import { Test, TestingModule } from '@nestjs/testing';
import { MongoTopicRepository } from './mongo-topic-repository';
import { getModelToken } from '@nestjs/mongoose';
import { Course } from '../../domain/entities/course.entity';
import { NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { Topic } from '../../domain/entities/topic.entity';

describe('MongoTopicRepository', () => {
	let repository: MongoTopicRepository;
	let courseModel: jest.Mocked<Model<any>>;

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			providers: [
				MongoTopicRepository,
				{
					provide: getModelToken(Course.name),
					useValue: {
						findOneAndUpdate: jest.fn(),
					},
				},
			],
		}).compile();

		repository = module.get<MongoTopicRepository>(MongoTopicRepository);
		courseModel = module.get(getModelToken(Course.name));
	});

	describe('addTopic', () => {
		it('debe agregar un tópico con preguntas correctamente', async () => {
			const courseId = 'course123';
			const unitId = 'unit456';

			const topic = new Topic({
				title: 'Título del Tópico',
				type: 'quiz',
				completionType: 'quiz',
				content: '',
				videoUrl: '',
				downloadUrl: '',
				order: 1,
				questions: [
					{
						questionText: '¿Cuál es la capital de Bolivia?',
						options: [
							{ text: 'La Paz', isCorrect: false },
							{ text: 'Sucre', isCorrect: true },
						],
					},
				],
			});

			const fakeUpdatedCourse = {
				_id: courseId,
				name: 'Curso de prueba',
				description: 'Curso de ejemplo',
				image: '',
				isActive: true,
				majorId: 'major123',
				teacherId: 'teacher123',
				units: [
					{
						_id: unitId,
						title: 'Unidad 1',
						topics: [
							{
								title: topic.title,
								type: topic.type,
								completionType: topic.completionType,
								content: topic.content,
								videoUrl: topic.videoUrl,
								downloadUrl: topic.downloadUrl,
								order: topic.order,
								questions: topic.questions,
							},
						],
					},
				],
				createdAt: new Date(),
				updatedAt: new Date(),
			};

			courseModel.findOneAndUpdate.mockReturnValueOnce({
				lean: jest.fn().mockResolvedValueOnce(fakeUpdatedCourse),
			} as any);

			const result = await repository.addTopic(courseId, unitId, topic);

			expect(courseModel.findOneAndUpdate).toHaveBeenCalledWith(
				{ _id: courseId },
				{
					$push: {
						'units.$[unit].topics': {
							title: topic.title,
							type: topic.type,
							completionType: topic.completionType,
							content: topic.content,
							videoUrl: topic.videoUrl,
							downloadUrl: topic.downloadUrl,
							order: topic.order,
							questions: [
								{
									questionText: '¿Cuál es la capital de Bolivia?',
									options: [
										{ text: 'La Paz', isCorrect: false },
										{ text: 'Sucre', isCorrect: true },
									],
								},
							],
						},
					},
				},
				{
					arrayFilters: [{ 'unit._id': unitId }],
					new: true,
					runValidators: true,
				},
			);

			expect(result).toBeInstanceOf(Course);
			expect(result.units?.[0]?.topics?.[0]?.questions?.[0]?.questionText).toBe(
				'¿Cuál es la capital de Bolivia?',
			);
			expect(result.units?.[0].topics[0].questions[0].options.length).toBe(2);
		});

		it('debe lanzar NotFoundException si no se encuentra el curso o unidad', async () => {
			courseModel.findOneAndUpdate.mockReturnValueOnce({
				lean: jest.fn().mockResolvedValueOnce(null),
			} as any);

			await expect(
				repository.addTopic('cursoX', 'unidadY', new Topic({ title: 'X' })),
			).rejects.toThrow(NotFoundException);
		});
	});
});

import { Injectable, Inject, NotFoundException, BadRequestException } from '@nestjs/common';
import { Subtopic } from 'src/modules/courses/domain/entities/subtopic.entity';
import { CompletionType } from 'src/modules/courses/domain/enums/subtopic-type.enum';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import {
	PROGRAMS_REPOSITORY,
	ProgramRepositoryInterface,
} from 'src/modules/courses/domain/interfaces/program-repository';
import { UpdateSubtopicDto } from 'src/modules/courses/presentation/dtos/subtopic/update-suptopic.dto';
import { FileResource } from 'src/modules/storage/domain/file-resource.entity';
import {
	FILE_STORAGE_REPOSITORY,
	FileStorageRepositoryInterface,
} from 'src/modules/storage/domain/file-storage-repository.interface';

@Injectable()
export class UpdateSubtopicUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,

		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseServiceInterface,

		@Inject(FILE_STORAGE_REPOSITORY)
		private readonly fileStorageRepo: FileStorageRepositoryInterface,
	) {}

	async execute(params: {
		programAcronym: string;
		courseSlug: string;
		unitSlug: string;
		topicSlug: string;
		subtopicSlug: string;
		dto: UpdateSubtopicDto;
		file?: Express.Multer.File;
		uploaderId: string;
	}): Promise<Subtopic> {
		const { programAcronym, courseSlug, unitSlug, topicSlug, subtopicSlug, dto, file, uploaderId } = params;

		const program = await this.programRepo.findByAcronym(programAcronym);
		if (!program) throw new NotFoundException('Programa académico no encontrado');

		const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		const unit = course.units?.find((u) => u.slug === unitSlug);
		if (!unit) throw new NotFoundException('Unidad no encontrada');

		const topic = unit.topics?.find((t) => t.slug === topicSlug);
		if (!topic) throw new NotFoundException('Tópico no encontrado');

		const subtopicIndex = topic.subtopics?.findIndex((s) => s.slug === subtopicSlug);
		if (subtopicIndex === -1 || subtopicIndex === undefined) {
			throw new NotFoundException('Subtópico no encontrado');
		}

		const existingSubtopic = topic.subtopics[subtopicIndex];
		let fileUrl: string | undefined = undefined;

		if (file && (dto.type === 'video' || dto.type === 'download')) {
			const savedFile = await this.fileStorageRepo.saveFile(
				new FileResource({
					filename: file.filename,
					originalName: file.originalname,
					mimeType: file.mimetype,
					sizeInBytes: file.size,
					sizeInMb: +(file.size / (1024 * 1024)).toFixed(2),
					context: 'subtopic',
					uploaderId,
					courseId: course.id,
					topicId: topic.id,
					description: 'Archivo actualizado del subtópico',
				}),
			);
			fileUrl = savedFile.filename;
		}

		switch (dto.type) {
			case 'text':
				if (!dto.content?.trim()) {
					throw new BadRequestException('El contenido del subtópico tipo texto es obligatorio.');
				}
				dto.completionType = CompletionType.AUTOMATIC;
				break;

			case 'video':
				fileUrl = fileUrl ?? existingSubtopic.videoUrl;
				if (!fileUrl) {
					throw new BadRequestException('Debe subir un archivo de video o conservar el actual.');
				}
				dto.completionType = CompletionType.AUTOMATIC;
				break;

			case 'download':
				fileUrl = fileUrl ?? existingSubtopic.downloadUrl;
				if (!fileUrl) {
					throw new BadRequestException('Debe subir un archivo para descarga o conservar el actual.');
				}
				dto.completionType = CompletionType.DOWNLOAD;
				break;

			case 'quiz':
				if (!dto.quiz || !dto.quiz.length) {
					throw new BadRequestException('Debe proporcionar al menos una pregunta para el cuestionario.');
				}
				dto.completionType = CompletionType.QUIZ;
				break;

			default:
				throw new BadRequestException(`Tipo de subtópico no válido: ${dto.type}`);
		}

		const subtopic = new Subtopic({
			title: dto.title,
			type: dto.type,
			order: dto.order,
			completionType: dto.completionType,
			content: dto.content,
			videoUrl: dto.type === 'video' ? fileUrl : undefined,
			downloadUrl: dto.type === 'download' ? fileUrl : undefined,
			quiz:
				dto.type === 'quiz'
					? dto.quiz?.map((q) => ({
							title: q.title,
							questionText: q.questionText,
							options: q.options.map((opt) => ({
								text: opt.text,
								isCorrect: opt.isCorrect,
							})),
						}))
					: undefined,
		});

		const updatedTopic = await this.courseRepo.updateSubtopic(course.id, unit.id!, topic.id!, subtopicIndex, subtopic);

		return updatedTopic;
	}
}

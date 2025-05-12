import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { Topic } from 'src/modules/courses/domain/entities/topic.entity';
import { CompletionType } from 'src/modules/courses/domain/enums/topic-type.enum';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import { CreateTopicDto } from 'src/modules/courses/presentation/dtos/topic/create-topic.dto';

@Injectable()
export class AddTopicUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(courseId: string, unitId: string, dto: CreateTopicDto): Promise<Course> {
		if (!Types.ObjectId.isValid(courseId)) {
			throw new BadRequestException('El ID del curso no es válido.');
		}

		const course = await this.repo.findById(courseId);
		if (!course) throw new NotFoundException('Curso no encontrado.');

		const unit = course.units?.find((u) => u._id === unitId || u._id?.toString() === unitId);
		if (!unit) throw new NotFoundException('Unidad no encontrada.');

		// Validaciones según el tipo
		switch (dto.type) {
			case 'texto':
				if (!dto.content?.trim()) {
					throw new BadRequestException('El contenido del tópico tipo texto es obligatorio.');
				}
				delete dto.videoUrl;
				delete dto.downloadUrl;
				delete dto.quizId;
				dto.completionType = CompletionType.AUTOMATIC;
				break;

			case 'video':
				if (!dto.videoUrl || dto.videoUrl.trim() === '') {
					throw new BadRequestException('Debe proporcionar una URL de video.');
				}
				delete dto.content;
				delete dto.downloadUrl;
				delete dto.quizId;
				dto.completionType = CompletionType.AUTOMATIC;
				break;

			case 'download':
				if (!dto.downloadUrl || dto.downloadUrl.trim() === '') {
					throw new BadRequestException('Debe proporcionar una URL de descarga.');
				}
				delete dto.videoUrl;
				delete dto.content;
				delete dto.quizId;
				dto.completionType = CompletionType.DOWNLOAD;
				break;

			case 'quiz':
				delete dto.content;
				delete dto.videoUrl;
				delete dto.downloadUrl;
				dto.completionType = CompletionType.QUIZ;
				break;

			default:
				throw new BadRequestException(`Tipo de tópico no válido: ${dto.type}`);
		}

		// Orden automático
		const order = (unit.topics ?? []).length + 1;

		// Crear la entidad
		const topic = new Topic({
			title: dto.title,
			type: dto.type,
			completionType: dto.completionType,
			content: dto.content,
			videoUrl: dto.videoUrl,
			downloadUrl: dto.downloadUrl,
			quizId: dto.quizId ?? '',
			order,
		});

		return this.repo.addTopic(courseId, unitId, topic);
	}
}

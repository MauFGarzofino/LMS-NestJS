import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { Topic } from 'src/modules/courses/domain/entities/topic.entity';
import { CompletionType } from 'src/modules/courses/domain/enums/topic-type.enum';
import {
	COURSES_REPOSITORY,
	CourseServiceInterface,
} from 'src/modules/courses/domain/interfaces/course-service.interface';
import { UpdateTopicDto } from 'src/modules/courses/presentation/dtos/topic/updated-topic.dto';

@Injectable()
export class UpdateTopicUseCase {
	constructor(
		@Inject(COURSES_REPOSITORY)
		private readonly repo: CourseServiceInterface,
	) {}

	async execute(courseId: string, unitId: string, topicId: string, dto: UpdateTopicDto): Promise<Course> {
		if (!Types.ObjectId.isValid(courseId)) {
			throw new BadRequestException('El ID del curso no es válido.');
		}

		const course = await this.repo.findById(courseId);
		if (!course) throw new NotFoundException('Curso no encontrado');

		const unit = course.units?.find((u) => u._id === unitId || u._id?.toString() === unitId);
		if (!unit) throw new NotFoundException('Unidad no encontrada');

		const topic = unit.topics.find((t) => t._id === topicId || t._id?.toString() === topicId);
		if (!topic) throw new NotFoundException('Tópico no encontrado');

		const resultingType = dto.type ?? topic.type;

		// Validaciones según tipo
		switch (resultingType) {
			case 'texto':
				if ('content' in dto && (!dto.content || dto.content.trim() === '')) {
					throw new BadRequestException('El contenido del tópico es requerido.');
				}
				delete dto.videoUrl;
				delete dto.downloadUrl;
				delete dto.quizId;
				dto.completionType = CompletionType.AUTOMATIC;
				break;

			case 'video':
				if ('videoUrl' in dto && (!dto.videoUrl || dto.videoUrl.trim() === '')) {
					throw new BadRequestException('Debe proporcionar una URL de video válida.');
				}
				delete dto.content;
				delete dto.downloadUrl;
				delete dto.quizId;
				dto.completionType = CompletionType.AUTOMATIC;
				break;

			case 'download':
				if ('downloadUrl' in dto && (!dto.downloadUrl || dto.downloadUrl.trim() === '')) {
					throw new BadRequestException('Debe proporcionar una URL de descarga válida.');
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
		}

		const partialUpdate: Partial<Topic> = {
			title: dto.title,
			type: resultingType,
			completionType: dto.completionType,
			content: dto.content,
			videoUrl: dto.videoUrl,
			downloadUrl: dto.downloadUrl,
			quizId: dto.quizId ?? '',
			order: dto.order,
		};

		return this.repo.updateTopic(courseId, unitId, topicId, partialUpdate);
	}
}

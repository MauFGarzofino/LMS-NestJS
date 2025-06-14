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
import { CreateSubtopicDto } from 'src/modules/courses/presentation/dtos/subtopic/create-subtopic.dto';

@Injectable()
export class AddSubtopicUseCase {
	constructor(
		@Inject(PROGRAMS_REPOSITORY)
		private readonly programRepo: ProgramRepositoryInterface,

		@Inject(COURSES_REPOSITORY)
		private readonly courseRepo: CourseServiceInterface,
	) {}

	async execute(params: {
		programAcronym: string;
		courseSlug: string;
		unitSlug: string;
		topicSlug: string;
		dto: CreateSubtopicDto;
	}): Promise<Subtopic> {
		const { programAcronym, courseSlug, unitSlug, topicSlug, dto } = params;

		const program = await this.programRepo.findByAcronym(programAcronym);
		if (!program) throw new NotFoundException('Programa académico no encontrado');

		const course = await this.courseRepo.findBySlugAndProgramId(courseSlug, program.id);
		if (!course) throw new NotFoundException('Curso no encontrado');

		const unit = course.units?.find((u) => u.slug === unitSlug);
		if (!unit) throw new NotFoundException('Unidad no encontrada');

		const topic = unit.topics?.find((t) => t.slug === topicSlug);
		if (!topic) throw new NotFoundException('Tópico no encontrado');

		// Validaciones y limpieza según tipo
		switch (dto.type) {
			case 'texto':
				if (!dto.content?.trim()) {
					throw new BadRequestException('El contenido del subtópico tipo texto es obligatorio.');
				}
				dto.completionType = CompletionType.AUTOMATIC;
				delete dto.videoUrl;
				delete dto.downloadUrl;
				delete dto.quizId;
				break;

			case 'video':
				if (!dto.videoUrl?.trim()) {
					throw new BadRequestException('Debe proporcionar una URL de video.');
				}
				dto.completionType = CompletionType.AUTOMATIC;
				delete dto.content;
				delete dto.downloadUrl;
				delete dto.quizId;
				break;

			case 'download':
				if (!dto.downloadUrl?.trim()) {
					throw new BadRequestException('Debe proporcionar una URL de descarga.');
				}
				dto.completionType = CompletionType.DOWNLOAD;
				delete dto.content;
				delete dto.videoUrl;
				delete dto.quizId;
				break;

			case 'quiz':
				if (!dto.quizId?.trim()) {
					throw new BadRequestException('Debe proporcionar el ID del cuestionario.');
				}
				dto.completionType = CompletionType.QUIZ;
				delete dto.content;
				delete dto.videoUrl;
				delete dto.downloadUrl;
				break;

			default:
				throw new BadRequestException(`Tipo de subtópico no válido: ${dto.type}`);
		}

		const subtopic = new Subtopic({
			title: dto.title,
			type: dto.type,
			completionType: dto.completionType,
			content: dto.content,
			videoUrl: dto.videoUrl,
			downloadUrl: dto.downloadUrl,
			quizId: dto.quizId,
		});

		return this.courseRepo.addSubtopic(course.id, unit._id!, topic._id!, subtopic);
	}
}

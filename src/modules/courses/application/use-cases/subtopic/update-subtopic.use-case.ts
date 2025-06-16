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

@Injectable()
export class UpdateSubtopicUseCase {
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
		subtopicSlug: string;
		dto: UpdateSubtopicDto;
	}): Promise<Subtopic> {
		const { programAcronym, courseSlug, unitSlug, topicSlug, subtopicSlug, dto } = params;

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

		// Validaciones por tipo
		switch (dto.type) {
			case 'texto':
				if (!dto.content?.trim()) {
					throw new BadRequestException('El contenido del subtópico tipo texto es obligatorio.');
				}
				dto.completionType = CompletionType.AUTOMATIC;
				delete dto.videoUrl;
				delete dto.downloadUrl;
				delete dto.quiz;
				break;

			case 'video':
				if (!dto.videoUrl?.trim()) {
					throw new BadRequestException('Debe proporcionar una URL de video.');
				}
				dto.completionType = CompletionType.AUTOMATIC;
				delete dto.content;
				delete dto.downloadUrl;
				delete dto.quiz;
				break;

			case 'download':
				if (!dto.downloadUrl?.trim()) {
					throw new BadRequestException('Debe proporcionar una URL de descarga.');
				}
				dto.completionType = CompletionType.DOWNLOAD;
				delete dto.content;
				delete dto.videoUrl;
				delete dto.quiz;
				break;

			case 'quiz':
				if (!dto.quiz || !dto.quiz.length) {
					throw new BadRequestException('Debe proporcionar al menos una pregunta para el cuestionario.');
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
			order: dto.order,
			completionType: dto.completionType,
			content: dto.content,
			videoUrl: dto.videoUrl,
			downloadUrl: dto.downloadUrl,
			quiz: dto.quiz?.map((q) => ({
				title: q.title,
				questionText: q.questionText,
				options: q.options.map((opt) => ({
					text: opt.text,
					isCorrect: opt.isCorrect,
				})),
			})),
		});

		// Repositorio retorna el tópico actualizado completo
		const updatedTopic = await this.courseRepo.updateSubtopic(course.id, unit.id!, topic.id!, subtopicIndex, subtopic);

		return updatedTopic;
	}
}

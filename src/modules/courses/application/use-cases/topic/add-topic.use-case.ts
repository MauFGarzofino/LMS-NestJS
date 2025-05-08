import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { Topic } from 'src/modules/courses/domain/entities/topic.entity';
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

	async execute(
		courseId: string,
		unitId: string,
		dto: CreateTopicDto,
	): Promise<Course> {
		const course = await this.repo.findById(courseId);
		if (!course) throw new NotFoundException('Curso no encontrado.');

		const unit = course.units?.find(
			(u) => u._id === unitId || u._id?.toString() === unitId,
		);
		if (!unit) throw new NotFoundException('Unidad no encontrada.');

		const existingTopics = unit.topics ?? [];
		const order = existingTopics.length + 1;

		const topic = new Topic({
			title: dto.title,
			type: dto.type,
			completionType: dto.completionType,
			content: dto.content,
			videoUrl: dto.videoUrl,
			downloadUrl: dto.downloadUrl,
			questions: dto.questions?.map((q) => ({
				questionText: q.questionText,
				options: q.options.map((opt) => ({
					text: opt.text,
					isCorrect: opt.isCorrect,
				})),
			})),
			order,
		});

		return this.repo.addTopic(courseId, unitId, topic);
	}
}

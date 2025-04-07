import { Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
import { Topic } from 'src/modules/courses/domain/entities/topic.entity';
import { COURSES_REPOSITORY, CourseServiceInterface } from 'src/modules/courses/domain/interfaces/course-repository';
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
		const topic = new Topic({
			title: dto.title,
			type: dto.type,
			content: dto.content,
			videoUrl: dto.videoUrl,
			order: dto.order,
		});

		return this.repo.addTopic(courseId, unitId, topic);
	}
}

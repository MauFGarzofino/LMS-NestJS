import { Inject, Injectable } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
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

	async execute(
		courseId: string,
		unitId: string,
		topicId: string,
		dto: UpdateTopicDto,
	): Promise<Course> {
		return this.repo.updateTopic(courseId, unitId, topicId, dto);
	}
}

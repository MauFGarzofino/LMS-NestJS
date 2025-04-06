import { plainToInstance } from 'class-transformer';
import { Course } from '../../domain/entities/course.entity';
import { GetCourseDto } from '../dtos/course/getCourseDto';

export function mapToGetCourseDto(course: Course): GetCourseDto {
	return plainToInstance(GetCourseDto, course, {
		excludeExtraneousValues: true,
	});
}

import { plainToInstance } from 'class-transformer';
import { Course } from '../../domain/entities/course.entity';
import { PublicCourseDto } from '../dtos/course/public-course.dto';

export function mapToPublicCourseDto(
	course: Pick<Course, 'name' | 'description' | 'image'>,
): PublicCourseDto {
	return plainToInstance(PublicCourseDto, course, {
		excludeExtraneousValues: true,
	});
}

import { plainToInstance } from 'class-transformer';
import { Course } from '../../domain/entities/course.entity';
import { GetCourseDto } from '../dtos/course/get-course.dto';
import { mapToGetUnitDto } from './map-to-get-unit-dto.mapper';

export function mapToGetCourseDto(course: Course): GetCourseDto {
	const dto = plainToInstance(GetCourseDto, course, {
		excludeExtraneousValues: true,
	});

	// Mapear las unidades manualmente si existen
	dto.units = course.units?.map(mapToGetUnitDto) ?? [];

	return dto;
}

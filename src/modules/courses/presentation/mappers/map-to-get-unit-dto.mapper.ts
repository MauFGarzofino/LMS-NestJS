import { plainToInstance } from 'class-transformer';
import { Unit } from '../../domain/entities/unit.entity';
import { GetUnitDto } from '../dtos/unit/get-unit.dto';
import { mapToGetTopicDto } from './map-to-get-topic-dto.mapper';

export function mapToGetUnitDto(unit: Unit): GetUnitDto {
	const dto = plainToInstance(GetUnitDto, unit, {
		excludeExtraneousValues: true,
	});

	dto._id = unit._id?.toString?.() || '';
	dto.topics = unit.topics?.map(mapToGetTopicDto) ?? [];

	return dto;
}

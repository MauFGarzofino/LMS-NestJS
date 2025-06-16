import { plainToInstance } from 'class-transformer';
import { Unit } from '../../domain/entities/unit.entity';
import { GetUnitDto } from '../dtos/unit/get-unit.dto';

export function mapToGetUnitDto(unit: Unit): GetUnitDto {
	return plainToInstance(GetUnitDto, unit, {
		excludeExtraneousValues: true,
	});
}

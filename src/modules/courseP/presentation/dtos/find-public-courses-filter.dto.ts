import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FindPublicCoursesFilterDto {
	@ApiPropertyOptional({ description: 'Acrónimo del programa' })
	@IsString()
	programAcronym: string;

	@ApiPropertyOptional({ description: 'Nombre parcial del curso' })
	@IsOptional()
	@IsString()
	name?: string;

	@ApiPropertyOptional({ description: 'ID del docente' })
	@IsOptional()
	@IsString()
	teacherId?: string;

	@ApiPropertyOptional({ example: 1, minimum: 1, default: 1 })
	@IsOptional()
	@Type(() => Number)
	@IsNumber()
	@Min(1)
	page?: number;

	@ApiPropertyOptional({ example: 6, minimum: 1, default: 6 })
	@IsOptional()
	@Type(() => Number)
	@IsNumber()
	@Min(1)
	limit?: number;
}

import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class FindPublicCoursesFilterDto {
	@ApiPropertyOptional({  })
	@IsOptional()
	@IsString()
	majorId?: string;

	@ApiPropertyOptional({ example: 'Curso' })
	@IsOptional()
	@IsString()
	name?: string;

	@ApiPropertyOptional({ })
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

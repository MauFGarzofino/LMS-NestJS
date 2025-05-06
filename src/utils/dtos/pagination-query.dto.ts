import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsPositive, Max } from 'class-validator';

export class PaginationQueryDto {r
	@ApiPropertyOptional({ default: 1, minimum: 1, maximum: 100 })
	@IsOptional()
	@Type(() => Number)
	@IsNumber()
	@IsPositive()
	@Max(100)
	page?: number = 1;

	@ApiPropertyOptional({ default: 5, minimum: 1, maximum: 10 })
	@IsOptional()
	@Type(() => Number)
	@IsNumber()
	@IsPositive()
	@Max(10)
	limit?: number = 5;
}

import { Type } from 'class-transformer';
import { IsNumber, IsOptional, IsPositive, Max } from 'class-validator';

export class PaginationQueryDto {
	@IsOptional()
	@Type(() => Number)
	@IsNumber()
	@IsPositive()
	@Max(100)
	page?: number = 1;

	@IsOptional()
	@Type(() => Number)
	@IsNumber()
	@IsPositive()
	@Max(10)
	limit?: number = 5;
}

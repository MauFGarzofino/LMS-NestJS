import { Type } from 'class-transformer';
import { IsString, IsDateString, IsOptional, IsArray, IsNumber } from 'class-validator';

export class CreateTaskDto {
	@IsString()
	title: string;

	@IsString()
	description: string;

	@IsDateString()
	dueDate: string;

	@Type(() => Number)
	@IsNumber()
	maxScore: number;

	@IsOptional()
	@IsString()
	unitSlug?: string;

	@IsOptional()
	@IsArray()
	@IsString({ each: true })
	resources?: string[];
}

import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateQuestionOptionDto {
	@ApiPropertyOptional()
	@IsString()
	@IsOptional()
	text?: string;

	@ApiPropertyOptional()
	@IsOptional()
	isCorrect?: boolean;
}

export class UpdateQuestionDto {
	@ApiPropertyOptional()
	@IsString()
	@IsOptional()
	questionText?: string;

	@ApiPropertyOptional({ type: [UpdateQuestionOptionDto] })
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => UpdateQuestionOptionDto)
	@IsOptional()
	options?: UpdateQuestionOptionDto[];
}

export class UpdateQuizDto {
	@ApiPropertyOptional()
	@IsString()
	@IsOptional()
	title?: string;

	@ApiPropertyOptional({ type: [UpdateQuestionDto] })
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => UpdateQuestionDto)
	@IsOptional()
	questions?: UpdateQuestionDto[];
}

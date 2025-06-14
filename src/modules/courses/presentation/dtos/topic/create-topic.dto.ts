import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateSubtopicDto } from '../subtopic/create-subtopic.dto';

export class CreateTopicDto {
	@ApiProperty({ example: 'Introducción a la lógica' })
	@IsString()
	title: string;

	@ApiPropertyOptional({ example: 'Este tópico cubre los fundamentos de la lógica matemática' })
	@IsOptional()
	@IsString()
	description?: string;

	@ApiPropertyOptional({ example: 1 })
	@IsOptional()
	@IsNumber()
	order?: number;

	@ApiPropertyOptional({ example: false })
	@IsOptional()
	@IsBoolean()
	completed?: boolean;

	@ApiProperty({ type: [CreateSubtopicDto] })
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => CreateSubtopicDto)
	subtopics: CreateSubtopicDto[];
}

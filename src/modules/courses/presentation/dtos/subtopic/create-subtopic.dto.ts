import { ApiPropertyOptional, ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsOptional, IsString, IsNumber, IsArray, ValidateNested } from 'class-validator';
import { SubtopicType, CompletionType } from 'src/modules/courses/domain/enums/subtopic-type.enum';

export class CreateQuestionOptionDto {
	@ApiProperty({ example: 'La Paz' })
	@IsString()
	text: string;

	@ApiProperty({ example: false })
	isCorrect: boolean;
}

export class CreateQuestionDto {
	@ApiProperty({ example: 'Pregunta 1' })
	@IsString()
	title: string;

	@ApiProperty({ example: '¿Cuál es la capital de Bolivia?' })
	@IsString()
	questionText: string;

	@ApiProperty({ type: [CreateQuestionOptionDto] })
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => CreateQuestionOptionDto)
	options: CreateQuestionOptionDto[];
}

export class CreateSubtopicDto {
	@ApiProperty({ example: 'cuestionario' })
	@IsString()
	title: string;

	@ApiProperty({ enum: SubtopicType })
	@IsEnum(SubtopicType)
	type: SubtopicType;

	@ApiProperty({ enum: CompletionType })
	@IsEnum(CompletionType)
	completionType: CompletionType;

	@ApiPropertyOptional({ example: 'Contenido en formato texto...' })
	@IsOptional()
	@IsString()
	content?: string;

	@ApiPropertyOptional({ example: 'https://example.com/video.mp4' })
	@IsOptional()
	@IsString()
	videoUrl?: string;

	@ApiPropertyOptional({ example: 'https://example.com/file.pdf' })
	@IsOptional()
	@IsString()
	downloadUrl?: string;

	@ApiPropertyOptional({ type: [CreateQuestionDto] })
	@IsOptional()
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => CreateQuestionDto)
	quiz?: CreateQuestionDto[];

	@ApiPropertyOptional({ example: 1 })
	@IsOptional()
	@IsNumber()
	order?: number;
}

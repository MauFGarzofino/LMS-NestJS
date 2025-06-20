import { ApiPropertyOptional, ApiProperty } from '@nestjs/swagger';
import { plainToInstance, Transform, Type } from 'class-transformer';
import { IsEnum, IsOptional, IsString, ValidateNested } from 'class-validator';
import { SubtopicType, CompletionType } from 'src/modules/courses/domain/enums/subtopic-type.enum';

export class CreateQuestionOptionDto {
	@ApiProperty({ example: 'Respuesta 1' })
	@IsString()
	text: string;

	@ApiProperty({ example: false })
	isCorrect: boolean;
}

export class CreateQuestionDto {
	@IsString()
	title: string;

	@IsString()
	questionText: string;

	@ApiProperty({ type: [CreateQuestionOptionDto] })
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

	@ApiPropertyOptional({
		type: 'string',
		format: 'binary',
		description: 'Archivo subido (PDF, video, etc.)',
	})
	@IsOptional()
	file?: any; // Simbolico para swagger

	@ApiPropertyOptional({ type: [CreateQuestionDto] })
	@IsOptional()
	@Transform(({ value }) => {
		if (typeof value === 'string') {
			try {
				const parsed = JSON.parse(value);
				const arr = Array.isArray(parsed) ? parsed : [parsed];
				return arr.map((q) => plainToInstance(CreateQuestionDto, q));
			} catch {
				return undefined;
			}
		}
		if (Array.isArray(value)) {
			return value.map((q) => plainToInstance(CreateQuestionDto, q));
		}
		return value;
	})
	@ValidateNested({ each: true })
	@Type(() => CreateQuestionDto)
	quiz?: CreateQuestionDto[];
}

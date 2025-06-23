import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsOptional, IsString, ValidateNested } from 'class-validator';
import { SubtopicType, CompletionType } from 'src/modules/courses/domain/enums/subtopic-type.enum';

export class CreateSubtopicBaseDto {
	@ApiProperty({ example: 'Material introductorio' })
	@IsString()
	title: string;

	@ApiProperty({ enum: SubtopicType })
	@IsEnum(SubtopicType)
	type: SubtopicType;

	@ApiProperty({ enum: CompletionType })
	@IsEnum(CompletionType)
	completionType: CompletionType;

	@ApiPropertyOptional({ example: 'Descripción opcional del subtópico.' })
	@IsOptional()
	@IsString()
	description?: string;
}

export class CreateQuestionOptionDto {
	@IsString()
	text: string;

	isCorrect: boolean;
}

export class CreateQuestionDto {
	@IsString()
	title: string;

	@IsString()
	questionText: string;

	@ApiPropertyOptional({
		type: [CreateQuestionDto],
		example: [
			{
				title: 'Pregunta 1',
				questionText: '¿Cuál es la afirmación correcta?',
				options: [
					{ text: 'La lógica es una ciencia exacta.', isCorrect: true },
					{ text: 'La lógica es subjetiva.', isCorrect: false },
					{ text: 'La lógica depende del idioma.', isCorrect: false },
					{ text: 'La lógica es solo una opinión.', isCorrect: false },
				],
			},
			{
				title: 'Pregunta 2',
				questionText: '¿Qué es una proposición lógica?',
				options: [
					{ text: 'Una afirmación que puede ser verdadera o falsa.', isCorrect: true },
					{ text: 'Una frase que siempre es verdadera.', isCorrect: false },
					{ text: 'Una pregunta sin respuesta.', isCorrect: false },
					{ text: 'Una opinión con argumentos.', isCorrect: false },
				],
			},
		],
		description:
			'Array de preguntas en formato JSON. Requiere "title", "questionText" y una lista de "options" con al menos una opción correcta.',
	})
	@ValidateNested({ each: true })
	@Type(() => CreateQuestionOptionDto)
	options: CreateQuestionOptionDto[];
}

export class CreateQuizSubtopicDto extends CreateSubtopicBaseDto {
	@ValidateNested({ each: true })
	@Type(() => CreateQuestionDto)
	@IsArray()
	quiz: CreateQuestionDto[];
}

export class CreateTextSubtopicDto extends CreateSubtopicBaseDto {
	@ApiPropertyOptional({ example: 'Contenido en formato texto enriquecido...' })
	@IsOptional()
	@IsString()
	content?: string;
}

export class CreateFileSubtopicDto extends CreateSubtopicBaseDto {
	@ApiPropertyOptional({
		type: 'string',
		format: 'binary',
		description: 'Archivo subido (PDF, video, etc.)',
	})
	@IsOptional()
	file?: any;
}

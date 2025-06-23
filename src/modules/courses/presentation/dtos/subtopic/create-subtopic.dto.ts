import { ApiPropertyOptional, ApiProperty } from '@nestjs/swagger';
import { plainToInstance, Transform, Type } from 'class-transformer';
import { IsEnum, IsOptional, IsString, ValidateNested } from 'class-validator';
import { SubtopicType, CompletionType } from 'src/modules/courses/domain/enums/subtopic-type.enum';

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

	@ApiProperty({ type: [CreateQuestionOptionDto] })
	@ValidateNested({ each: true })
	@Type(() => CreateQuestionOptionDto)
	options: CreateQuestionOptionDto[];
}

export class CreateSubtopicDto {
	@ApiProperty({ example: 'Subtópico 1' })
	@IsString()
	title: string;

	@ApiPropertyOptional({ example: 'Descripción adicional de subtópico (para videos)' })
	@IsString()
	description?: string;

	@ApiProperty({ enum: SubtopicType })
	@IsEnum(SubtopicType)
	type: SubtopicType;

	@ApiProperty({ enum: CompletionType })
	@IsEnum(CompletionType)
	completionType: CompletionType;

	@ApiPropertyOptional({ example: 'Ejemplo contenido del texto' })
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

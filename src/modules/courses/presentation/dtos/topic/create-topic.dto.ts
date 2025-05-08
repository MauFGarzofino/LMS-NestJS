import {
	IsArray,
	IsEnum,
	IsNotEmpty,
	IsString,
	ValidateNested,
	ArrayMinSize,
	IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum TopicType {
	TEXTO = 'texto',
	VIDEO = 'video',
	QUIZ = 'quiz',
	DOWNLOAD = 'download',
}

export enum CompletionType {
	AUTOMATIC = 'automatic',
	QUIZ = 'quiz',
	DOWNLOAD = 'download',
}

// --- Opciones del quiz ---
export class QuestionOptionDto {
	@ApiProperty({ example: 'Es una serie de pasos lógicos' })
	@IsString()
	@IsNotEmpty()
	text: string;

	@ApiProperty({ example: true })
	@IsNotEmpty()
	isCorrect: boolean;
}

// --- Pregunta del quiz ---
export class QuestionDto {
	@ApiProperty({ example: '¿Qué es un algoritmo?' })
	@IsString()
	@IsNotEmpty()
	questionText: string;

	@ApiProperty({
		type: [QuestionOptionDto],
		example: [
			{ text: 'Una receta', isCorrect: false },
			{ text: 'Conjunto de pasos', isCorrect: true },
		],
	})
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => QuestionOptionDto)
	@ArrayMinSize(2)
	options: QuestionOptionDto[];
}

// --- Base común para todos los tipos de tópico ---
export class BaseCreateTopicDto {
	@ApiProperty({ example: '¿Qué es un algoritmo?' })
	@IsNotEmpty()
	@IsString()
	title: string;

	@ApiProperty({
		example: TopicType.TEXTO,
		enum: TopicType,
		description:
			'Tipo de contenido del tópico. Afecta qué campos son requeridos.',
	})
	@IsNotEmpty()
	@IsEnum(TopicType)
	type: TopicType;

	@ApiProperty({
		example: CompletionType.AUTOMATIC,
		enum: CompletionType,
		description:
			'Define cómo se valida el completado del tópico (puede o no coincidir con el tipo).',
	})
	@IsNotEmpty()
	@IsEnum(CompletionType)
	completionType: CompletionType;
}

// --- Tópico tipo texto ---
export class CreateTextTopicDto extends BaseCreateTopicDto {
	@ApiProperty({
		example: 'Un algoritmo es una secuencia de pasos...',
		description: 'Contenido textual del tópico',
	})
	@IsNotEmpty()
	@IsString()
	content: string;
}

// --- Tópico tipo video ---
export class CreateVideoTopicDto extends BaseCreateTopicDto {
	@ApiProperty({
		example: 'https://youtube.com/watch?v=abc123',
		description: 'URL del video a visualizar',
	})
	@IsNotEmpty()
	@IsString()
	videoUrl: string;
}

// --- Tópico tipo descarga ---
export class CreateDownloadTopicDto extends BaseCreateTopicDto {
	@ApiProperty({
		example: 'https://misitio.com/files/algoritmos.pdf',
		description: 'URL del archivo para descargar',
	})
	@IsNotEmpty()
	@IsString()
	downloadUrl: string;
}

// --- Tópico tipo quiz ---
export class CreateQuizTopicDto extends BaseCreateTopicDto {
	@ApiProperty({
		type: [QuestionDto],
		description: 'Lista de preguntas del quiz',
	})
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => QuestionDto)
	@ArrayMinSize(1)
	questions: QuestionDto[];
}

export class CreateTopicDto {
	@IsNotEmpty()
	@IsString()
	title: string;

	@IsNotEmpty()
	@IsEnum(TopicType)
	type: TopicType;

	@IsNotEmpty()
	@IsEnum(CompletionType)
	completionType: CompletionType;

	@IsOptional()
	@IsString()
	content?: string;

	@IsOptional()
	@IsString()
	videoUrl?: string;

	@IsOptional()
	@IsString()
	downloadUrl?: string;

	@IsOptional()
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => QuestionDto)
	questions?: QuestionDto[];
}

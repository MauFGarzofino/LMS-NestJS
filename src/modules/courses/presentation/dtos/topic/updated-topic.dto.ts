import { IsOptional, IsString, IsIn, IsNumber, IsEnum, IsMongoId } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CompletionType } from 'src/modules/courses/domain/enums/topic-type.enum';

export class UpdateTopicDto {
	@ApiPropertyOptional({ example: 'Introducción a los algoritmos' })
	@IsOptional()
	@IsString()
	title?: string;

	@ApiPropertyOptional({
		example: 'texto',
		enum: ['texto', 'video', 'quiz', 'download'],
		description: 'Tipo de contenido del tópico',
	})
	@IsOptional()
	@IsIn(['texto', 'video', 'quiz', 'download'])
	type?: 'texto' | 'video' | 'quiz' | 'download';

	@IsOptional()
	@IsEnum(CompletionType)
	completionType: CompletionType;

	@ApiPropertyOptional({
		example: 'Un algoritmo es una secuencia finita de pasos...',
	})
	@IsOptional()
	@IsString()
	content?: string;

	@ApiPropertyOptional({ example: 'https://youtube.com/watch?v=abc123' })
	@IsOptional()
	@IsString()
	videoUrl?: string;

	@ApiPropertyOptional({
		example: 3,
		description: 'Orden del tópico en la unidad',
	})
	@IsOptional()
	@IsNumber()
	order?: number;

	@ApiPropertyOptional({
		example: 'https://misitio.com/files/introduccion.pdf',
	})
	@IsOptional()
	downloadUrl?: string;

	@IsOptional()
	@IsMongoId()
	quizId?: string;
}

import { IsOptional, IsString, IsIn, IsNumber } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateTopicDto {
	@ApiPropertyOptional({ example: 'Introducción a los algoritmos' })
	@IsOptional()
	@IsString()
	title?: string;

	@ApiPropertyOptional({
		example: 'texto',
		enum: ['texto', 'video', 'quiz'],
		description: 'Tipo de contenido del tópico',
	})
	@IsOptional()
	@IsIn(['texto', 'video', 'quiz'])
	type?: 'texto' | 'video' | 'quiz';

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
}

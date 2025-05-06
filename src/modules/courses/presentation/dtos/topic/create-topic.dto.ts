import { IsNotEmpty, IsOptional, IsString, IsIn } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTopicDto {
	@ApiProperty({ example: '¿Qué es un algoritmo?' })
	@IsNotEmpty()
	@IsString()
	title: string;

	@ApiProperty({
		example: 'texto',
		enum: ['texto', 'video', 'quiz'],
		description: 'Tipo de contenido del tópico',
	})
	@IsNotEmpty()
	@IsIn(['texto', 'video', 'quiz'])
	type: 'texto' | 'video' | 'quiz';

	@ApiPropertyOptional({ example: 'Un algoritmo es un conjunto de pasos...' })
	@IsOptional()
	@IsString()
	content?: string;

	@ApiPropertyOptional({
		example: 'https://youtube.com/watch?v=abc123',
		description: 'URL del video si type es "video"',
	})
	@IsOptional()
	@IsString()
	videoUrl?: string;
}

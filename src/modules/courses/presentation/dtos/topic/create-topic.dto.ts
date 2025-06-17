import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateTopicDto {
	@ApiProperty({ example: 'Introducción a la lógica' })
	@IsString()
	title: string;

	@ApiPropertyOptional({ example: 'Este tópico cubre los fundamentos de la lógica matemática' })
	@IsOptional()
	@IsString()
	description?: string;
}

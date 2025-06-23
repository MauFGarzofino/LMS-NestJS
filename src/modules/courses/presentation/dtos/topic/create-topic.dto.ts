import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateTopicDto {
	@ApiProperty({ example: 'Funciones' })
	@IsString()
	title: string;

	@ApiPropertyOptional({ example: 'Este tópico cubre los fundamentos...' })
	@IsOptional()
	@IsString()
	description?: string;
}

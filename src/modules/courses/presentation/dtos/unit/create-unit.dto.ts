import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUnitDto {
	@ApiProperty({ example: 'Unidad 1: Introducción a la lógica' })
	@IsNotEmpty()
	@IsString()
	title: string;

	@ApiPropertyOptional({ example: 'Conceptos básicos de lógica matemática' })
	@IsOptional()
	@IsString()
	description?: string;
}

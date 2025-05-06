import { IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUnitDto {
	@ApiPropertyOptional({ example: 'Unidad 1: Introducción' })
	@IsOptional()
	@IsString()
	title?: string;

	@ApiPropertyOptional({ example: 'Esta unidad cubre los conceptos básicos.' })
	@IsOptional()
	@IsString()
	description?: string;

	@ApiPropertyOptional({
		example: 1,
		description: 'Orden de aparición (entero)',
	})
	@IsOptional()
	@IsNumber()
	order?: number;
}

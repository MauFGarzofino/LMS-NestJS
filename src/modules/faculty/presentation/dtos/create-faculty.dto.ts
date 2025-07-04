import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateFacultyDto {
	@ApiProperty({ example: 'Facultad de Ciencias y Tecnología' })
	@IsNotEmpty()
	@IsString()
	name: string;

	@ApiProperty({ example: 'FCT' })
	@IsNotEmpty()
	@IsString()
	shortName: string;

	@ApiPropertyOptional({
		type: 'string',
		format: 'binary',
		description: 'Imagen del escudo de la facultad',
	})
	@IsOptional()
	shieldImage?: any; 
}

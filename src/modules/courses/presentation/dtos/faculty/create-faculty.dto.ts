import { ApiProperty } from '@nestjs/swagger';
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

	@ApiProperty({ example: 'https://example.com/escudo.png', required: false })
	@IsOptional()
	@IsString()
	shieldUrl?: string;
}

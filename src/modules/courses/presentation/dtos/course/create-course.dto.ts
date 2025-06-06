import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';

export class CreateCourseDto {
	@ApiProperty({ example: 'Cálculo I' })
	@IsNotEmpty()
	@IsString()
	name: string;

	@ApiProperty({ example: 'Curso de introducción al cálculo diferencial' })
	@IsOptional()
	@IsString()
	description?: string;

	@ApiProperty({ example: 'https://ejemplo.com/imagen-curso.jpg' })
	@IsOptional()
	@IsString()
	image?: string;

	@ApiProperty({ example: '68112870f14c0829e8a60261' })
	@IsNotEmpty()
	@IsString()
	programId: string;

	@ApiProperty({ example: '67fefc84e8830c78063612f5', required: false })
	@IsOptional()
	@IsString()
	teacherId?: string;

	@ApiProperty({ example: 1, description: 'Nivel curricular: semestre, año o módulo' })
	@IsNotEmpty()
	@IsNumber()
	academicLevel: number;

	@ApiProperty({ example: '2025-I' })
	@IsNotEmpty()
	@IsString()
	academicPeriod: string;
}

import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCourseDto {
	@ApiProperty({ example: 'Course A' })
	@IsNotEmpty()
	@IsString()
	name: string;

	@ApiProperty({ example: 'Descripción' })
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
	majorId: string;

	@ApiProperty({ example: '67fefc84e8830c78063612f5' })
	@IsNotEmpty()
	@IsString()
	teacherId: string;
}

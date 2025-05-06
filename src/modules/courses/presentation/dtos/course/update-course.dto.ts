import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateCourseDto {
	@ApiPropertyOptional({ example: 'Matemática II' })
	@IsOptional()
	@IsString()
	name?: string;

	@ApiPropertyOptional({ example: 'Curso de álgebra lineal' })
	@IsOptional()
	@IsString()
	description?: string;

	@ApiPropertyOptional({ example: 'https://image.com/course.jpg' })
	@IsOptional()
	@IsString()
	image?: string;

	@ApiPropertyOptional({ example: '6532ecddf1565d205d8c1f52' })
	@IsOptional()
	@IsString()
	majorId?: string;
}

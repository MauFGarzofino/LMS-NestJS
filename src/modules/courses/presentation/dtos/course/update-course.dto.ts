import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber } from 'class-validator';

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
	programId?: string;

	@ApiPropertyOptional({ example: '6532ecddf1565d205d8c1f52' })
	@IsOptional()
	@IsString()
	teacherId?: string;

	@ApiPropertyOptional({ example: 2 })
	@IsOptional()
	@IsNumber()
	academicLevel?: number;

	@ApiPropertyOptional({ example: '2025-II' })
	@IsOptional()
	@IsString()
	academicPeriod?: string;
}

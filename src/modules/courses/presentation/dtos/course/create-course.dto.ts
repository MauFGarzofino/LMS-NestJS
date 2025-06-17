import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Transform, Type } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString, IsNumber, ValidateNested, IsMongoId } from 'class-validator';
import { lowerCaseTransformer } from 'src/utils/transformers/lower-case.transformer';

export class EvaluationCriteriaDto {
	@Expose()
	@ApiProperty({ example: 'G' })
	@IsNotEmpty()
	@IsString()
	code: string;

	@Expose()
	@ApiProperty({ example: 25 })
	@IsNotEmpty()
	@IsNumber()
	quizWeight: number;

	@Expose()
	@ApiProperty({ example: 25 })
	@IsNotEmpty()
	@IsNumber()
	taskWeight: number;

	@Expose()
	@ApiProperty({ example: 50 })
	@IsNotEmpty()
	@IsNumber()
	finalExamWeight: number;
}

export class CreateCourseDto {
	@ApiProperty({ example: 'Cálculo I', description: 'Nombre del curso' })
	@IsNotEmpty()
	@IsString()
	name: string;

	@ApiProperty({
		example: 'Curso de introducción al cálculo diferencial',
		description: 'Descripción del curso (opcional)',
	})
	@IsOptional()
	@IsString()
	description?: string;

	@ApiProperty({
		example: 'https://ejemplo.com/imagen-curso.jpg',
		description: 'URL de la imagen de portada del curso (opcional)',
	})
	@IsOptional()
	@IsString()
	image?: string;

	@ApiProperty({
		example: 'TIC',
		description: 'Acrónimo del programa al que pertenece el curso',
	})
	@IsNotEmpty()
	@IsString()
	@Transform(lowerCaseTransformer)
	programAcronym: string;

	@ApiProperty({
		example: '67fefc84e8830c78063612f5',
		required: false,
		description: 'ID del docente asignado al curso (opcional)',
	})
	@IsOptional()
	@IsMongoId({
		message: 'Debe proporcionar un ID válido',
	})
	teacherId?: string;

	@ApiProperty({
		example: 1,
		description: 'Nivel académico: semestre, año o módulo (según el programa)',
	})
	@IsNotEmpty()
	@IsNumber()
	academicLevel: number;

	@ApiProperty({
		example: '2025-I',
		description: 'Período académico (por ejemplo, "2025-I", "2025-II")',
	})
	@IsNotEmpty()
	@IsString()
	academicPeriod: string;

	@ApiPropertyOptional({ type: EvaluationCriteriaDto })
	@IsOptional()
	@ValidateNested()
	@Type(() => EvaluationCriteriaDto)
	evaluationCriteria?: EvaluationCriteriaDto;
}

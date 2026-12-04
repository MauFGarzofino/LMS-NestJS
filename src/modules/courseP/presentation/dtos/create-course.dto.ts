import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, plainToInstance, Transform, Type } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString, IsNumber, ValidateNested, IsUUID } from 'class-validator';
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

	@ApiPropertyOptional({
		type: 'string',
		format: 'binary',
		description: 'Imagen de portada del curso (formato JPG, PNG o WEBP)',
	})
	@IsOptional()
	headerImage?: any; //swagger

	@ApiProperty({
		example: 'TIC',
		description: 'Acrónimo del programa al que pertenece el curso (opcional)',
	})
	@IsOptional()
	@IsString()
	@Transform(lowerCaseTransformer)
	programAcronym?: string;

	@ApiProperty({
		example: '67fefc84e8830c78063612f5',
		required: false,
		description: 'ID del docente asignado al curso (opcional)',
	})
	@IsOptional()
	@IsUUID('4', { message: 'Debe proporcionar un UUID válido' })
	@Transform(({ value }) => (value === '' ? undefined : value))
	teacherId?: string;

	@ApiProperty({
		example: 1,
		description: 'Nivel académico: semestre, año o módulo (según el programa)',
	})
	@IsNotEmpty()
	@Transform(({ value }) => Number(value))
	academicLevel: number;

	@ApiProperty({
		example: '2025-I',
		description: 'Período académico (por ejemplo, "2025-I", "2025-II")',
	})
	@IsNotEmpty()
	@IsString()
	academicPeriod: string;

	@ApiPropertyOptional({
		example: 'MAT101',
		description: 'Sigla del curso o materia (opcional)',
	})
	@IsOptional()
	@IsString()
	subjectCode?: string;

	@ApiPropertyOptional({
		example: 'Grupo 1',
		description: 'Grupo del curso (opcional)',
	})
	@IsOptional()
	@Transform(({ value }) => Number(value))
	group?: number;

	@ApiPropertyOptional({
		example: 'TB065HZX',
		description: 'Código de inscripción al curso (opcional)',
	})
	@IsOptional()
	@IsString()
	enrollmentCode?: string;

	@ApiPropertyOptional({ type: EvaluationCriteriaDto })
	@IsOptional()
	@Transform(({ value }) => {
		if (typeof value === 'string') {
			try {
				const parsed = JSON.parse(value);
				return plainToInstance(EvaluationCriteriaDto, parsed);
			} catch {
				return undefined;
			}
		}
		return value;
	})
	@ValidateNested()
	@Type(() => EvaluationCriteriaDto)
	evaluationCriteria?: EvaluationCriteriaDto;
}

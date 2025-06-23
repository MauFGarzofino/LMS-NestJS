import { ApiPropertyOptional } from '@nestjs/swagger';
import { plainToInstance, Transform, Type } from 'class-transformer';
import { IsOptional, IsString, IsMongoId, ValidateNested } from 'class-validator';
import { EvaluationCriteriaDto } from './create-course.dto';

export class UpdateCourseDto {
	@ApiPropertyOptional()
	@IsOptional()
	@IsString()
	name?: string;

	@ApiPropertyOptional()
	@IsOptional()
	@IsString()
	description?: string;

	@ApiPropertyOptional()
	@IsOptional()
	headerImage?: any;

	@ApiPropertyOptional()
	@IsOptional()
	@IsString()
	@Transform(({ value }) => value?.toLowerCase())
	programAcronym?: string;

	@ApiPropertyOptional()
	@IsOptional()
	@IsMongoId()
	@Transform(({ value }) => (value === '' ? undefined : value))
	teacherId?: string;

	@ApiPropertyOptional({ example: 1 })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	academicLevel?: number;

	@ApiPropertyOptional({ example: '2025-I' })
	@IsOptional()
	@IsString()
	academicPeriod?: string;

	@ApiPropertyOptional({ example: 'MAT101' })
	@IsOptional()
	@IsString()
	subjectCode?: string;

	@ApiPropertyOptional({ example: 'Grupo 1' })
	@IsOptional()
	@Transform(({ value }) => Number(value))
	group?: number;

	@ApiPropertyOptional({ example: 'TB065HZX' })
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

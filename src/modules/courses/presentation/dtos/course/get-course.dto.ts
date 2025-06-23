import { Expose, Type } from 'class-transformer';
import { GetUnitDto } from '../unit/get-unit.dto';
import { EvaluationCriteriaDto } from './create-course.dto';

export class GetCourseDto {
	@Expose()
	id: string;

	@Expose()
	slug: string;

	@Expose()
	name: string;

	@Expose()
	description?: string;

	@Expose()
	headerImage?: string;

	@Expose()
	isActive: boolean;

	@Expose()
	programId: string;

	@Expose()
	teacherId?: string;

	@Expose()
	teacherName?: string;

	@Expose()
	enrollmentCode: string;

	@Expose()
	academicLevel: number;

	@Expose()
	academicPeriod: string;

	@Expose()
	@Type(() => GetUnitDto)
	units: GetUnitDto[];

	@Expose()
	createdAt: Date;

	@Expose()
	updatedAt: Date;

	@Expose()
	@Type(() => EvaluationCriteriaDto)
	evaluationCriteria?: EvaluationCriteriaDto;
}

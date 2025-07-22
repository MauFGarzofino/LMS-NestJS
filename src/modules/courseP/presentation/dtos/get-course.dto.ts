import { Expose, Type } from 'class-transformer';
import { GetUnidadDto} from 'src/modules/unidad/presentation/dtos/get-unidad.dto';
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
	enrollmentCode: string;

	@Expose()
	academicLevel: number;

	@Expose()
	academicPeriod: string;

	@Expose()
	@Type(() => GetUnidadDto)
	units: GetUnidadDto[];

	@Expose()
	createdAt: Date;

	@Expose()
	updatedAt: Date;

	@Expose()
	@Type(() => EvaluationCriteriaDto)
	evaluationCriteria?: EvaluationCriteriaDto;
}

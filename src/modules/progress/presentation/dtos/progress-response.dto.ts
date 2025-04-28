import { Expose, Type } from 'class-transformer';
import { UnitProgressResponseDto } from './unit-progress-response.dto';

export class ProgressResponseDto {
	@Expose()
	_id: string;

	@Expose()
	userId: string;

	@Expose()
	courseId: string;

	@Expose()
	enrollmentDate: Date;

	@Expose()
	overallProgress: number;

	@Expose()
	@Type(() => UnitProgressResponseDto)
	units: UnitProgressResponseDto[];
}

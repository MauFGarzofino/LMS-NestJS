import { Expose, Type } from 'class-transformer';
import { UnitDto } from './UnitDto';

export class GetCourseDto {
	@Expose()
	id: string;

	@Expose()
	name: string;

	@Expose()
	description?: string;

	@Expose()
	image?: string;

	@Expose()
	enrollmentCode: string;

	@Expose()
	isActive: boolean;

	@Expose()
	majorId: string;

	@Expose()
	majorName?: string;

	@Expose()
	teacherId: string;

	@Expose()
	@Type(() => UnitDto)
	units: UnitDto[];

	@Expose()
	createdAt: Date;

	@Expose()
	updatedAt: Date;
}

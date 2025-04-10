import { Unit } from './unit.entity';

export class Course {
	id?: string;
	name: string;
	description?: string;
	image?: string;
	isActive?: boolean;
	enrollmentCode: string;

	majorId: string;
	teacherId: string;
	teacherName?: string;

	units?: Unit[];

	createdAt: Date;
	updatedAt: Date;

	constructor(partial: Partial<Course>) {
		this.id = partial.id ?? '';
		this.name = partial.name ?? '';
		this.description = partial.description ?? '';
		this.image = partial.image ?? '';
		this.isActive = partial.isActive ?? true;
		this.enrollmentCode = partial.enrollmentCode ?? '';
		this.majorId = partial.majorId ?? '';
		this.teacherId = partial.teacherId ?? '';
		this.teacherName = partial.teacherName ?? '';
		this.units = partial.units ?? [];
		this.createdAt = partial.createdAt ?? new Date();
		this.updatedAt = partial.updatedAt ?? new Date();
	}
}

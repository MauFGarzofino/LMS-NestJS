export class EnrollmentCode {
	id?: string;
	code: string;
	courseId: string;
	isActive: boolean;
	createdAt: Date;
	updatedAt: Date;

	constructor(partial: Partial<EnrollmentCode>) {
		this.id = partial.id ?? '';
		this.code = partial.code ?? '';
		this.courseId = partial.courseId ?? '';
		this.isActive = partial.isActive ?? true;
		this.createdAt = partial.createdAt ?? new Date();
		this.updatedAt = partial.updatedAt ?? new Date();
	}
}

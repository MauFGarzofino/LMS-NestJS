export class EnrolledCourseProgress {
	courseId: string;
	name: string;
	description?: string;
	image?: string;
	teacherName: string;
	overallProgress: number;
	state: 'Activo' | 'En progreso';

	constructor(partial: Partial<EnrolledCourseProgress>) {
		Object.assign(this, partial);
	}
}

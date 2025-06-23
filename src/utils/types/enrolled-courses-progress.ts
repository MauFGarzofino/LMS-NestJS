export class EnrolledCourseProgress {
	courseId: string;
	programId: string;
	name: string;
	description?: string;
	image?: string;
	teacherName: string;
	overallProgress: number;
	state: 'En progreso' | 'Finalizado';

	constructor(partial: Partial<EnrolledCourseProgress>) {
		Object.assign(this, partial);
	}
}

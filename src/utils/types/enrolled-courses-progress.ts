export class EnrolledCourseProgress {
	courseId: string;
	majorId: string;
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

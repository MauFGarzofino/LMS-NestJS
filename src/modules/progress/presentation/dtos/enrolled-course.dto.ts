import { Expose } from 'class-transformer';

export class EnrolledCourseProgressDto {
	@Expose()
	programId: string;

	@Expose()
	courseId: string;

	@Expose()
	name: string;

	@Expose()
	description?: string;

	@Expose()
	image?: string;

	@Expose()
	teacherName: string;

	@Expose()
	overallProgress: number;

	@Expose()
	state: 'En progreso' | 'Finalizado';
}

import { Expose } from 'class-transformer';

export class PublicCourseDto {
	@Expose()
	name: string;

	@Expose()
	description?: string;

	@Expose()
	image?: string;

	@Expose()
	teacherName: string;
}

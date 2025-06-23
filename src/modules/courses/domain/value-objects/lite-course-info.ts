export class LiteCourseInfo {
	id?: string;

	slug?: string;
	name: string;
	description?: string;
	headerImage?: string;
	teacherName: string;
	academicLevel?: number;
	academicPeriod?: string;
	progress: number;

	constructor(partial: Partial<LiteCourseInfo>) {
		Object.assign(this, partial);
	}
}

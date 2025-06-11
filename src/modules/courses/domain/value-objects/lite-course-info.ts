export class LiteCourseInfo {
	id: string;
	slug?: string;
	name: string;
	description?: string;
	image?: string;
	teacherName: string;
	academicLevel?: number;
	academicPeriod?: string;

	constructor(partial: Partial<LiteCourseInfo>) {
		Object.assign(this, partial);
	}
}

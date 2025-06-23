import { HttpStatus } from '@nestjs/common';
import { LiteCourseInfo } from 'src/modules/courses/domain/value-objects/lite-course-info';

export class GroupedCoursesResponse {
	statusCode: number;
	message: string;
	studyModality: string;
	data: { academicLevel: number; courses: LiteCourseInfo[] }[];

	constructor(
		studyModality: string,
		data: { academicLevel: number; courses: LiteCourseInfo[] }[],
		message = 'Success',
		statusCode = HttpStatus.OK,
	) {
		this.statusCode = statusCode;
		this.message = message;
		this.studyModality = studyModality;
		this.data = data;
	}
}

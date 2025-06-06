import { HttpStatus } from '@nestjs/common';
import { LiteCourseInfo } from 'src/modules/courses/domain/value-objects/lite-course-info';

export class GroupedCoursesResponse {
	statusCode: number;
	message: string;
	groupBy: string;
	data: { academicLevel: number; courses: LiteCourseInfo[] }[];

	constructor(
		groupBy: string,
		data: { academicLevel: number; courses: LiteCourseInfo[] }[],
		message = 'Success',
		statusCode = HttpStatus.OK,
	) {
		this.statusCode = statusCode;
		this.message = message;
		this.groupBy = groupBy;
		this.data = data;
	}
}

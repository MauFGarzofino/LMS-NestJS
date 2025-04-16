import { IsNotEmpty, IsString } from 'class-validator';

export class EnrollInCourseDto {
	@IsNotEmpty()
	@IsString()
	code: string;
}

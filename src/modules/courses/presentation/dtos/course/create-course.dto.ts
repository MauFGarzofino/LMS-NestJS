import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCourseDto {
	@IsNotEmpty()
	@IsString()
	name: string;

	@IsOptional()
	@IsString()
	description?: string;

	@IsOptional()
	@IsString()
	image?: string;

	@IsNotEmpty()
	@IsString()
	majorId: string;

	@IsNotEmpty()
	@IsString()
	teacherId: string;
}

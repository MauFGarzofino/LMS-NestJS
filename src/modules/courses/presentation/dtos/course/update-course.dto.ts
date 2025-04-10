import { IsOptional, IsString } from 'class-validator';

export class UpdateCourseDto {
	@IsOptional()
	@IsString()
	name?: string;

	@IsOptional()
	@IsString()
	description?: string;

	@IsOptional()
	@IsString()
	image?: string;

	@IsOptional()
	@IsString()
	majorId?: string;
}

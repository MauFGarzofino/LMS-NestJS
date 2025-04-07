import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';
import { lowerCaseTransformer } from 'src/utils/transformers/lower-case.transformer';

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

	@IsOptional()
	@IsString()
	majorName?: string;

	@IsNotEmpty()
	@IsString()
	teacherId: string;

	@IsNotEmpty()
	@IsString()
	@Transform(lowerCaseTransformer)
	enrollmentCode: string;
}

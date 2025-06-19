import { IsOptional, IsString, IsEnum } from 'class-validator';

export class CreateFileResourceDto {
	@IsOptional()
	@IsString()
	description?: string;
}

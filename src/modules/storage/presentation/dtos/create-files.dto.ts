import { IsString, IsNumber, IsEnum, IsMongoId, IsOptional } from 'class-validator';

export class CreateFileResourceDto {
	@IsString()
	url: string;

	@IsString()
	originalName: string;

	@IsString()
	mimeType: string;

	@IsNumber()
	size: number;

	@IsEnum(['video', 'resource', 'task'])
	context: 'video' | 'resource' | 'task';

	@IsMongoId()
	courseId?: string;

	@IsMongoId()
	topicId?: string;

	@IsMongoId()
	progressId?: string;

	@IsMongoId()
	uploaderId: string;

	@IsOptional()
	@IsString()
	description?: string;
}

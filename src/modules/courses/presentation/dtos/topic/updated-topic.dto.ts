import { IsOptional, IsString, IsIn, IsNumber } from 'class-validator';

export class UpdateTopicDto {
	@IsOptional()
	@IsString()
	title?: string;

	@IsOptional()
	@IsIn(['texto', 'video', 'quiz'])
	type?: 'texto' | 'video' | 'quiz';

	@IsOptional()
	@IsString()
	content?: string;

	@IsOptional()
	@IsString()
	videoUrl?: string;

	@IsOptional()
	@IsNumber()
	order?: number;
}

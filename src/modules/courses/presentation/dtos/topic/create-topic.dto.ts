import {
	IsNotEmpty,
	IsOptional,
	IsString,
	IsIn,
	IsNumber,
} from 'class-validator';

export class CreateTopicDto {
	@IsNotEmpty()
	@IsString()
	title: string;

	@IsNotEmpty()
	@IsIn(['texto', 'video', 'quiz'])
	type: 'texto' | 'video' | 'quiz';

	@IsOptional()
	@IsString()
	content?: string;

	@IsOptional()
	@IsString()
	videoUrl?: string;

	@IsNotEmpty()
	@IsNumber()
	order: number;
}

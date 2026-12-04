import { IsString } from 'class-validator';

export class CompleteSubtopicDto {
	@IsString()
	userId: string;

	@IsString()
	programAcronym: string;

	@IsString()
	courseSlug: string;

	@IsString()
	unitSlug: string;

	@IsString()
	topicSlug: string;

	@IsString()
	subtopicSlug: string;

	payload?: any;
}

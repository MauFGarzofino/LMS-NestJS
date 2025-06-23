import { Expose, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { Question } from 'src/modules/courses/domain/entities/subtopic.entity';

export class GetSubtopicDto {
	@Expose()
	id: string;

	@Expose()
	@ApiProperty()
	title: string;

	@Expose()
	@ApiProperty()
	slug: string;

	@Expose()
	@ApiProperty()
	description?: string;

	@Expose()
	@ApiProperty()
	order: number;

	@Expose()
	@ApiProperty()
	type: string;

	@Expose()
	@ApiProperty()
	completionType: string;

	@Expose()
	@ApiProperty()
	content?: string;

	@Expose()
	@ApiProperty()
	videoUrl?: string;

	@Expose()
	@ApiProperty()
	downloadUrl?: string;

	@Expose()
	@Type(() => Question)
	quiz?: Question[];
}

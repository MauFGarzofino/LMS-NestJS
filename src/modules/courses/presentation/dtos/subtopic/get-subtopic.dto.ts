import { Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class GetSubtopicDto {
	@Expose()
	@ApiProperty()
	_id: string;

	@Expose()
	@ApiProperty()
	title: string;

	@Expose()
	@ApiProperty()
	slug: string;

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
	@ApiProperty()
	quizId?: string;

	@Expose()
	@ApiProperty()
	completed: boolean;
}

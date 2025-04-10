import { Expose } from 'class-transformer';

export class GetTopicDto {
	@Expose()
	_id: string;

	@Expose()
	title: string;

	@Expose()
	type: 'texto' | 'video' | 'quiz';

	@Expose()
	content?: string;

	@Expose()
	videoUrl?: string;

	@Expose()
	order: number;

	@Expose()
	requirements?: number[];
}

import { Expose } from 'class-transformer';
import { Topic } from 'src/modules/courses/domain/entities/topic.entity';

export class GetUnitDto {
	@Expose()
	_id: string;

	@Expose()
	title: string;

	@Expose()
	description?: string;

	@Expose()
	order: number;

	@Expose()
	requirements?: number[];

	@Expose()
	topics: Topic[];
}

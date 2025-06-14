import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { GetTopicDto } from '../topic/get-topic.dto';

export class GetUnitDto {
	@Expose()
	_id: string;

	@Expose()
	slug: string;

	@Expose()
	title: string;

	@Expose()
	description?: string;

	@Expose()
	order: number;

	@Expose()
	completed: boolean;

	@Expose()
	@ApiProperty({ type: [GetTopicDto] })
	@Type(() => GetTopicDto)
	topics: GetTopicDto[];
}

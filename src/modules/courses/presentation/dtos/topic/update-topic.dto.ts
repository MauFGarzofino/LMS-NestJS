import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateTopicDto } from './create-topic.dto';
import { IsOptional, IsNumber } from 'class-validator';

export class UpdateTopicDto extends PartialType(CreateTopicDto) {
	@ApiPropertyOptional({ example: 1 })
	@IsOptional()
	@IsNumber()
	order?: number;
}

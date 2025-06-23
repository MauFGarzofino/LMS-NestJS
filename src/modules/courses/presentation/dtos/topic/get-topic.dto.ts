import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { GetSubtopicDto } from '../subtopic/get-subtopic.dto';
import { Expose, Type } from 'class-transformer';

export class GetTopicDto {
	@Expose()
	@ApiProperty({ example: '684a6f5090d1886eb5531860' })
	id: string;

	@Expose()
	@ApiProperty({ example: 'topico-1' })
	slug: string;

	@Expose()
	@ApiProperty({ example: 'Tópico 1' })
	title: string;

	@Expose()
	@ApiPropertyOptional({ example: 'Este tópico cubre los fundamentos de la lógica matemática' })
	description?: string;

	@Expose()
	@ApiProperty({ example: 1 })
	order: number;

	@Expose()
	@Type(() => GetSubtopicDto)
	subtopics: GetSubtopicDto[];
}

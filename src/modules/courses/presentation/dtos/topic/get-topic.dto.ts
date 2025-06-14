import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { GetSubtopicDto } from '../subtopic/get-subtopic.dto';
import { Expose } from 'class-transformer';

export class GetTopicDto {
	@Expose()
	@ApiProperty({ example: '684a6f5090d1886eb5531860' })
	_id: string;

	@Expose()
	@ApiProperty({ example: 'introduccion-a-la-logica' })
	slug: string;

	@Expose()
	@ApiProperty({ example: 'Introducción a la lógica' })
	title: string;

	@Expose()
	@ApiPropertyOptional({ example: 'Este tópico cubre los fundamentos de la lógica matemática' })
	description?: string;

	@Expose()
	@ApiProperty({ example: 1 })
	order: number;

	@Expose()
	@ApiProperty({ example: false })
	completed: boolean;

	@Expose()
	@ApiProperty({ type: [GetSubtopicDto] })
	subtopics: GetSubtopicDto[];
}

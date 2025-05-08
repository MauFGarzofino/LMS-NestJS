import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class QuestionOptionDto {
	@Expose()
	@ApiProperty()
	text: string;

	@Expose()
	@ApiProperty()
	isCorrect: boolean;
}

export class QuestionDto {
	@Expose()
	@ApiProperty()
	questionText: string;

	@Expose()
	@Type(() => QuestionOptionDto)
	@ApiProperty({ type: [QuestionOptionDto] })
	options: QuestionOptionDto[];
}

export class GetTopicDto {
	@Expose()
	@ApiProperty()
	_id: string;

	@Expose()
	@ApiProperty()
	title: string;

	@Expose()
	@ApiProperty({ enum: ['texto', 'video', 'quiz', 'download'] })
	type: 'texto' | 'video' | 'quiz' | 'download';

	@Expose()
	@ApiProperty({ enum: ['automatic', 'quiz', 'download'] })
	completionType: 'automatic' | 'quiz' | 'download';

	@Expose()
	@ApiPropertyOptional()
	content?: string;

	@Expose()
	@ApiPropertyOptional()
	videoUrl?: string;

	@Expose()
	@ApiPropertyOptional()
	downloadUrl?: string;

	@Expose()
	@ApiPropertyOptional({ type: [QuestionDto] })
	@Type(() => QuestionDto)
	questions?: QuestionDto[];

	@Expose()
	@ApiProperty()
	order: number;

	@Expose()
	@ApiProperty()
	completed: boolean;
}

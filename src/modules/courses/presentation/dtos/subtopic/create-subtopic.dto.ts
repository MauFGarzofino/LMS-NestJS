import { ApiPropertyOptional, ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsBoolean, IsNumber } from 'class-validator';
import { SubtopicType, CompletionType } from 'src/modules/courses/domain/enums/subtopic-type.enum';

export class CreateSubtopicDto {
	@ApiProperty({ example: 'cuestionario' })
	@IsString()
	title: string;

	@ApiProperty({ enum: SubtopicType })
	@IsEnum(SubtopicType)
	type: SubtopicType;

	@ApiProperty({ enum: CompletionType })
	@IsEnum(CompletionType)
	completionType: CompletionType;

	@ApiPropertyOptional({ example: 'Contenido en formato texto...' })
	@IsOptional()
	@IsString()
	content?: string;

	@ApiPropertyOptional({ example: 'https://example.com/video.mp4' })
	@IsOptional()
	@IsString()
	videoUrl?: string;

	@ApiPropertyOptional({ example: 'https://example.com/file.pdf' })
	@IsOptional()
	@IsString()
	downloadUrl?: string;

	@ApiPropertyOptional({ example: '665c2488fc13ae0c450003b2' })
	@IsOptional()
	@IsString()
	quizId?: string;

	@ApiPropertyOptional({ example: 1 })
	@IsOptional()
	@IsNumber()
	order?: number;

	@ApiPropertyOptional({ default: false })
	@IsOptional()
	completed?: boolean;
}

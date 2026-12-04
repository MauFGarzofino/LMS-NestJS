import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsUrl,
  IsUUID,
  IsInt,
  Min,
} from 'class-validator';
import {
  SubtopicCompletionType,
  SubtopicType,
} from '../../domain/subtopic.enums';

export class CreateSubtopicDto {
  @ApiProperty({ example: 'Introducción a TypeORM' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'introduccion-a-typeorm' })
  @IsString()
  @IsNotEmpty()
  slug: string;

  @ApiProperty({ example: 'En esta lección veremos los fundamentos...' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 1, description: 'Orden del subtópico' })
  @IsInt()
  @Min(1)
  order: number;

  @ApiProperty({ enum: SubtopicType, example: SubtopicType.LESSON })
  @IsEnum(SubtopicType)
  type: SubtopicType;

  @ApiProperty({
    enum: SubtopicCompletionType,
    example: SubtopicCompletionType.AUTOMATIC,
  })
  @IsEnum(SubtopicCompletionType)
  completionType: SubtopicCompletionType;

  @ApiProperty({ example: 'https://youtube.com/watch?v=123', required: false })
  @IsUrl()
  @IsOptional()
  videoUrl?: string;

  @ApiProperty({ example: 'https://example.com/file.pdf', required: false })
  @IsUrl()
  @IsOptional()
  downloadUrl?: string;

  @ApiProperty({ example: '<h1>Título</h1><p>Contenido...</p>', required: false })
  @IsString()
  @IsOptional()
  content?: string;

  @ApiProperty({ description: 'ID del tópico al que pertenece' })
  @IsUUID('4')
  topicId: string;
}
import { IsArray, IsNotEmpty, IsString, ValidateNested, ArrayMinSize } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class QuestionOptionDto {
	@ApiProperty({ example: 'Es una serie de pasos lógicos' })
	@IsString()
	@IsNotEmpty()
	text: string;

	@ApiProperty({ example: true })
	@IsNotEmpty()
	isCorrect: boolean;
}

export class QuestionDto {
	@ApiProperty({ example: '¿Qué es un algoritmo?' })
	@IsString()
	@IsNotEmpty()
	questionText: string;

	@ApiProperty({ type: [QuestionOptionDto] })
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => QuestionOptionDto)
	@ArrayMinSize(2)
	options: QuestionOptionDto[];
}

export class CreateQuizDto {
	@ApiProperty()
	@IsString()
	@IsNotEmpty()
	title: string;

	@ApiProperty({ type: [QuestionDto] })
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => QuestionDto)
	@ArrayMinSize(1)
	questions: QuestionDto[];
}

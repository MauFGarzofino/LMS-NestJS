import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ProgramType, PostgraduateLevel, StudyModality } from 'src/modules/courses/domain/enums/program.enum';
import { lowerCaseTransformer } from 'src/utils/transformers/lower-case.transformer';

export class CreateProgramDto {
	@ApiProperty({ example: 'Ingeniería de Sistemas' })
	@IsNotEmpty()
	@IsString()
	name: string;

	@ApiProperty({ example: 'SIS' })
	@Transform(lowerCaseTransformer)
	@IsNotEmpty()
	@IsString()
	acronym: string;

	@ApiPropertyOptional({ example: 'Descripción del programa académico' })
	@IsOptional()
	@IsString()
	description?: string;

	@ApiProperty({ example: 'FCT' })
	@IsNotEmpty()
	@IsString()
	facultyShortName: string;

	@ApiProperty({ enum: ProgramType, example: 'pregrado' })
	@IsNotEmpty()
	@IsEnum(ProgramType)
	@Transform(lowerCaseTransformer)
	programType: ProgramType;

	@ApiPropertyOptional({ enum: PostgraduateLevel, example: 'diplomado' })
	@IsOptional()
	@IsEnum(PostgraduateLevel)
	@Transform(lowerCaseTransformer)
	postgraduateLevel?: PostgraduateLevel;

	@ApiProperty({ enum: StudyModality, example: 'modular' })
	@IsNotEmpty()
	@IsEnum(StudyModality)
	@Transform(lowerCaseTransformer)
	studyModality: StudyModality;

	@ApiPropertyOptional({ example: 5 })
	@IsOptional()
	durationYears?: number;

	@ApiPropertyOptional({ example: 6 })
	@IsOptional()
	durationMonths?: number;

	@ApiPropertyOptional({
		type: 'string',
		format: 'binary',
		description: 'Imagen del encabezado del programa académico (PNG, JPEG, WEBP)',
	})
	@IsOptional()
	headerImage?: any;
}
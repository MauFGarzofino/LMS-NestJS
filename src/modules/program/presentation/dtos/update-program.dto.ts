import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';
import { lowerCaseTransformer } from 'src/utils/transformers/lower-case.transformer';
import { ProgramType, PostgraduateLevel, StudyModality } from 'src/modules/courses/domain/enums/program.enum';

export class UpdateProgramDto {
	@ApiPropertyOptional({ example: 'Ingeniería de Sistemas' })
	@IsOptional()
	@IsString()
	name?: string;

	@ApiPropertyOptional({ example: 'SIS' })
	@Transform(lowerCaseTransformer)
	@IsOptional()
	@IsString()
	acronym?: string;

	@ApiPropertyOptional({ example: 'Descripción del programa académico' })
	@IsOptional()
	@IsString()
	description?: string;

	@ApiPropertyOptional({ example: 'FCT' })
	@IsOptional()
	@IsString()
	facultyShortName?: string;

	@ApiPropertyOptional({ enum: ProgramType, example: 'pregrado' })
	@IsOptional()
	@IsEnum(ProgramType)
	@Transform(lowerCaseTransformer)
	programType?: ProgramType;

	@ApiPropertyOptional({ enum: PostgraduateLevel, example: 'diplomado' })
	@IsOptional()
	@IsEnum(PostgraduateLevel)
	@Transform(lowerCaseTransformer)
	postgraduateLevel?: PostgraduateLevel;

	@ApiPropertyOptional({ enum: StudyModality, example: 'modular' })
	@IsOptional()
	@IsEnum(StudyModality)
	@Transform(lowerCaseTransformer)
	studyModality?: StudyModality;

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

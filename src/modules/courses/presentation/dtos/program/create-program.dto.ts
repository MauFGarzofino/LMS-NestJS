import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ProgramType, PostgraduateLevel, StudyModality } from 'src/modules/courses/domain/enums/program.enum';
import { lowerCaseTransformer } from 'src/utils/transformers/lower-case.transformer';

export class CreateProgramDto {
	@IsNotEmpty()
	@IsString()
	name: string;

	@Transform(lowerCaseTransformer)
	@IsNotEmpty()
	@IsString()
	acronym: string;

	@IsOptional()
	@IsString()
	description?: string;

	@IsOptional()
	@IsString()
	headerImage?: string;

	@IsNotEmpty()
	@IsString()
	facultyId: string;

	@IsNotEmpty()
	@IsEnum(ProgramType)
	@Transform(lowerCaseTransformer)
	programType: ProgramType;

	@IsOptional()
	@IsEnum(PostgraduateLevel)
	@Transform(lowerCaseTransformer)
	postgraduateLevel?: PostgraduateLevel;

	@IsNotEmpty()
	@IsEnum(StudyModality)
	@Transform(lowerCaseTransformer)
	studyModality: StudyModality;

	@IsOptional()
	durationYears?: number;

	@IsOptional()
	durationMonths?: number;
}

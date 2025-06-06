import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ProgramType, PostgraduateLevel, StudyModality } from 'src/modules/courses/domain/enums/program.enum';

export class UpdateProgramDto {
	@IsOptional()
	@IsString()
	name?: string;

	@IsOptional()
	@IsString()
	acronym?: string;

	@IsOptional()
	@IsString()
	description?: string;

	@IsOptional()
	@IsString()
	image?: string;

	@IsOptional()
	@IsString()
	facultyId?: string;

	@IsOptional()
	@IsEnum(ProgramType)
	programType?: ProgramType;

	@IsOptional()
	@IsEnum(PostgraduateLevel)
	postgraduateLevel?: PostgraduateLevel;

	@IsOptional()
	@IsEnum(StudyModality)
	studyModality?: StudyModality;

	@IsOptional()
	@IsNumber()
	@Min(1)
	durationYears?: number;

	@IsOptional()
	@IsNumber()
	@Min(1)
	durationMonths?: number;
}

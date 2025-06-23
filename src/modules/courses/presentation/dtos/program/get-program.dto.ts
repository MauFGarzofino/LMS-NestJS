import { Expose } from 'class-transformer';
import { ProgramType, PostgraduateLevel, StudyModality } from 'src/modules/courses/domain/enums/program.enum';

export class GetProgramDto {
	@Expose()
	id: string;

	@Expose()
	name: string;

	@Expose()
	acronym: string;

	@Expose()
	description?: string;

	@Expose()
	headerImage?: string;

	@Expose()
	isActive: boolean;

	@Expose()
	facultyId: string;

	@Expose()
	programType: ProgramType;

	@Expose()
	postgraduateLevel?: PostgraduateLevel;

	@Expose()
	studyModality: StudyModality;

	@Expose()
	durationYears?: number;

	@Expose()
	durationMonths?: number;

	@Expose()
	createdAt: Date;

	@Expose()
	updatedAt: Date;
}

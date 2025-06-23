import { ProgramType, PostgraduateLevel, StudyModality } from '../enums/program.enum';

export class Program {
	id: string;
	facultyId: string;

	name: string;
	acronym: string;
	description?: string;
	headerImage?: string;
	isActive: boolean;

	programType: ProgramType;
	postgraduateLevel?: PostgraduateLevel;
	studyModality: StudyModality;

	durationYears?: number; // usado para pregrado
	durationMonths?: number; // usado para posgrado

	createdAt: Date;
	updatedAt: Date;

	constructor(partial: Partial<Program>) {
		this.id = partial.id ?? '';
		this.name = partial.name ?? '';
		this.acronym = partial.acronym ?? '';
		this.description = partial.description ?? '';
		this.headerImage = partial.headerImage ?? '';
		this.isActive = partial.isActive ?? true;
		this.facultyId = partial.facultyId ?? '';
		this.programType = partial.programType ?? ProgramType.PREGRADO;
		this.postgraduateLevel = partial.postgraduateLevel;
		this.studyModality = partial.studyModality ?? StudyModality.SEMESTRAL;
		this.durationYears = partial.durationYears;
		this.durationMonths = partial.durationMonths;
		this.createdAt = partial.createdAt ?? new Date();
		this.updatedAt = partial.updatedAt ?? new Date();
	}
}

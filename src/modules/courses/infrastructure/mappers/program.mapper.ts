import { Program } from '../../domain/entities/program.entity';
import { ProgramDocument } from '../schemas/program.schema';

export function mapToDomainProgram(doc: ProgramDocument): Program {
	return new Program({
		id: doc.id?.toString?.() || String(doc._id),
		name: doc.name,
		acronym: doc.acronym,
		description: doc.description,
		headerImage: doc.headerImage,
		isActive: doc.isActive,
		facultyId: doc.facultyId?.toString?.() || '',
		programType: doc.programType,
		postgraduateLevel: doc.postgraduateLevel,
		studyModality: doc.studyModality,
		durationYears: doc.durationYears,
		durationMonths: doc.durationMonths,
		createdAt: doc.createdAt ? new Date(doc.createdAt) : new Date(),
		updatedAt: doc.updatedAt ? new Date(doc.updatedAt) : new Date(),
	});
}

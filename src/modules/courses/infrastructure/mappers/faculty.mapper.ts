import { Faculty } from '../../domain/entities/faculty.entity';
import { FacultyDocument } from '../schemas/faculty.schema';

export function mapToDomainFaculty(doc: FacultyDocument): Faculty {
	return new Faculty({
		id: doc.id?.toString?.() || String(doc._id), //revisar el error
		name: doc.name,
		shortName: doc.shortName,
		shieldUrl: doc.shieldUrl,
		isActive: doc.isActive,
	});
}

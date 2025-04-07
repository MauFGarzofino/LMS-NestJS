import { Course } from '../../domain/entities/course.entity';
import { CourseDocument } from '../schemas/course.schema';

export function mapToDomainCourse(doc: CourseDocument): Course {
	const course = new Course({
		id: doc.id?.toString?.() || String(doc._id),
		name: doc.name,
		description: doc.description ?? '',
		image: doc.image ?? '',
		enrollmentCode: doc.enrollmentCode,
		isActive: doc.isActive,
		majorId: doc.majorId.toString(),
		majorName: doc.majorName ?? '',
		teacherId: doc.teacherId.toString(),
		units: doc.units ?? [],
		createdAt: doc.createdAt ? new Date(doc.createdAt) : new Date(),
		updatedAt: doc.updatedAt ? new Date(doc.updatedAt) : new Date(),
	});

	return course;
}

import { Course } from '../../domain/entities/course.entity';
import { EnrollmentCodeDocument } from '../schemas/enrollment-code.schema';
import { CourseDocument } from '../schemas/course.schema';
import { Types } from 'mongoose';
import { Unit } from 'src/modules/courses/domain/entities/unit.entity';

export function mapToDomainCourse(doc: CourseDocument): Course {
	const course = new Course({
		id: doc.id?.toString?.() || String(doc._id),
		name: doc.name,
		description: doc.description ?? '',
		image: doc.image ?? '',
		isActive: doc.isActive,
		majorId: doc.majorId.toString(),
		teacherId: doc.teacherId.toString(),
		units: doc.units ?? [],
		createdAt: doc.createdAt ? new Date(doc.createdAt) : new Date(),
		updatedAt: doc.updatedAt ? new Date(doc.updatedAt) : new Date(),
	});

	return course;
}

export function mapToDomainCourseWithCode(
	doc: CourseDocument,
	code: EnrollmentCodeDocument,
): Course {
	return new Course({
		id: doc.id?.toString?.() || String(doc._id),
		name: doc.name,
		description: doc.description ?? '',
		image: doc.image ?? '',
		enrollmentCode: code.code,
		isActive: doc.isActive,
		majorId: doc.majorId.toString(),
		teacherId: doc.teacherId.toString(),
		units: doc.units ?? [],
		createdAt: doc.createdAt ? new Date(doc.createdAt) : new Date(),
		updatedAt: doc.updatedAt ? new Date(doc.updatedAt) : new Date(),
	});
}

export function mapToFullCourse(doc: CourseWithTeacherAndCode): Course {
	return new Course({
		id: doc._id.toString(),
		name: doc.name,
		description: doc.description ?? '',
		image: doc.image ?? '',
		enrollmentCode: doc.enrollmentCode ?? '',
		isActive: doc.isActive,
		majorId: doc.majorId?.toString(),
		teacherId: doc.teacherId?.toString(),
		teacherName:
			`${doc.teacherFirstName ?? ''} ${doc.teacherLastName ?? ''}`.trim(),
		units: doc.units ?? [],
		createdAt: doc.createdAt,
		updatedAt: doc.updatedAt,
	});
}

export function mapToCourseAdminList(doc: CourseWithTeacherAndCode): Course {
	return new Course({
		id: doc._id.toString(),
		name: doc.name,
		description: doc.description ?? '',
		image: doc.image ?? '',
		enrollmentCode: doc.enrollmentCode ?? '',
		isActive: doc.isActive,
		majorId: doc.majorId?.toString(),
		teacherId: doc.teacherId?.toString(),
		teacherName:
			`${doc.teacherFirstName ?? ''} ${doc.teacherLastName ?? ''}`.trim(),
		units: [],
		createdAt: doc.createdAt,
		updatedAt: doc.updatedAt,
	});
}

export type CourseWithTeacherAndCode = {
	_id: Types.ObjectId;
	name: string;
	description?: string;
	image?: string;
	isActive: boolean;
	majorId: string;
	teacherId: string;
	teacherFirstName?: string;
	teacherLastName?: string;
	units?: Unit[];
	enrollmentCode?: string;
	createdAt: Date;
	updatedAt: Date;
};

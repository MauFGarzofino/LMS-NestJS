import { Course } from '../../domain/entities/course.entity';
import { EnrollmentCodeDocument } from '../schemas/enrollment-code.schema';
import { CourseDocument } from '../schemas/course.schema';
import { LiteCourseInfo } from '../../domain/value-objects/lite-course-info';
import {
	CourseWithTeacherAndCode,
	LiteCourseInfoDocument,
} from '../types/course.types';

export function mapToDomainCourse(doc: CourseDocument): Course {
	const course = new Course({
		id: doc.id?.toString?.() || String(doc._id),
		name: doc.name,
		description: doc.description ?? '',
		image: doc.image ?? '',
		isActive: doc.isActive,
		majorId: doc.majorId.toString(),
		teacherId: doc.teacherId.toString(),
		units:
			doc.units?.map((unit) => ({
				...unit,
				topics:
					unit.topics?.map((topic) => ({
						...topic,
						questions: topic.questions ?? [],
					})) ?? [],
			})) ?? [],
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
		units:
			doc.units?.map((unit) => ({
				...unit,
				topics:
					unit.topics?.map((topic) => ({
						...topic,
						questions: topic.questions ?? [],
					})) ?? [],
			})) ?? [],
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

export function mapToLiteCourseInfoForProgress(
	doc: LiteCourseInfoDocument,
): LiteCourseInfo {
	return new LiteCourseInfo({
		id: doc._id.toString(),
		name: doc.name,
		description: doc.description ?? '',
		image: doc.image ?? '',
		teacherName: doc.teacherName,
	});
}

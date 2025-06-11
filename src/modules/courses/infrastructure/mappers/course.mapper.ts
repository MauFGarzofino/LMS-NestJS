import { Course } from '../../domain/entities/course.entity';
import { EnrollmentCodeDocument } from '../schemas/enrollment-code.schema';
import { CourseDocument } from '../schemas/course.schema';
import { LiteCourseInfo } from '../../domain/value-objects/lite-course-info';
import { CourseWithTeacherAndCode, LiteCourseInfoDocument } from '../types/course.types';

export function mapToDomainCourse(doc: CourseDocument): Course {
	return new Course({
		id: doc.id?.toString?.() || String(doc._id),
		slug: doc.slug ?? '',

		name: doc.name,
		description: doc.description ?? '',
		image: doc.image ?? '',
		isActive: doc.isActive,

		programId: doc.programId.toString(),
		teacherId: doc.teacherId?.toString?.(),
		teacherName: doc.teacherName ?? 'No asignado',

		enrollmentCodeId: doc.enrollmentCodeId?.toString?.() ?? '',

		academicLevel: doc.academicLevel,
		academicPeriod: doc.academicPeriod ?? '',

		evaluationCriteria: doc.evaluationCriteria
			? {
					code: doc.evaluationCriteria.code,
					quizWeight: doc.evaluationCriteria.quizWeight,
					taskWeight: doc.evaluationCriteria.taskWeight,
					finalExamWeight: doc.evaluationCriteria.finalExamWeight,
				}
			: undefined,

		units:
			doc.units?.map((unit) => ({
				...unit,
				topics:
					unit.topics?.map((topic) => ({
						...topic,
						quizId: topic.quizId?.toString?.() ?? '',
					})) ?? [],
			})) ?? [],

		createdAt: doc.createdAt ? new Date(doc.createdAt) : new Date(),
		updatedAt: doc.updatedAt ? new Date(doc.updatedAt) : new Date(),
	});
}

export function mapToDomainCourseWithCode(doc: CourseDocument, code: EnrollmentCodeDocument): Course {
	return new Course({
		id: doc.id?.toString?.() || String(doc._id),
		slug: doc.slug ?? '',

		name: doc.name,
		description: doc.description ?? '',
		image: doc.image ?? '',
		isActive: doc.isActive,

		programId: doc.programId.toString(),
		teacherId: doc.teacherId?.toString?.(),
		teacherName: doc.teacherName ?? 'No asignado',

		enrollmentCodeId: code._id?.toString() ?? '',
		enrollmentCode: code.code ?? '',

		academicLevel: doc.academicLevel,
		academicPeriod: doc.academicPeriod ?? '',

		evaluationCriteria: doc.evaluationCriteria
			? {
					code: doc.evaluationCriteria.code,
					quizWeight: doc.evaluationCriteria.quizWeight,
					taskWeight: doc.evaluationCriteria.taskWeight,
					finalExamWeight: doc.evaluationCriteria.finalExamWeight,
				}
			: undefined,

		units:
			doc.units?.map((unit) => ({
				...unit,
				topics:
					unit.topics?.map((topic) => ({
						...topic,
						quizId: topic.quizId?.toString?.() ?? '',
					})) ?? [],
			})) ?? [],

		createdAt: doc.createdAt ? new Date(doc.createdAt) : new Date(),
		updatedAt: doc.updatedAt ? new Date(doc.updatedAt) : new Date(),
	});
}

export function mapToFullCourse(doc: CourseWithTeacherAndCode): Course {
	return new Course({
		id: doc._id.toString(),
		slug: doc.slug ?? '',

		name: doc.name,
		description: doc.description ?? '',
		image: doc.image ?? '',
		enrollmentCodeId: doc.enrollmentCodeId?.toString() ?? '',
		enrollmentCode: doc.enrollmentCode ?? '',
		isActive: doc.isActive,
		programId: doc.programId?.toString(),
		teacherId: doc.teacherId?.toString(),
		teacherName: `${doc.teacherFirstName ?? ''} ${doc.teacherLastName ?? ''}`.trim() || 'No Asignado',

		units: doc.units ?? [],
		academicLevel: doc.academicLevel ?? 0,
		academicPeriod: doc.academicPeriod ?? '',

		evaluationCriteria: doc.evaluationCriteria
			? {
					code: doc.evaluationCriteria.code,
					quizWeight: doc.evaluationCriteria.quizWeight,
					taskWeight: doc.evaluationCriteria.taskWeight,
					finalExamWeight: doc.evaluationCriteria.finalExamWeight,
				}
			: undefined,

		createdAt: doc.createdAt,
		updatedAt: doc.updatedAt,
	});
}

export function mapToCourseAdminList(doc: CourseWithTeacherAndCode): Course {
	return new Course({
		id: doc._id.toString(),
		slug: doc.slug ?? '',

		name: doc.name,
		description: doc.description ?? '',
		image: doc.image ?? '',
		enrollmentCodeId: doc.enrollmentCodeId?.toString() ?? '',
		enrollmentCode: doc.enrollmentCode ?? '',
		isActive: doc.isActive,
		programId: doc.programId?.toString(),
		teacherId: doc.teacherId?.toString(),
		teacherName: `${doc.teacherFirstName ?? ''} ${doc.teacherLastName ?? ''}`.trim() || 'No Asignado',

		units: [],
		academicLevel: doc.academicLevel ?? 0,
		academicPeriod: doc.academicPeriod ?? '',

		evaluationCriteria: doc.evaluationCriteria
			? {
					code: doc.evaluationCriteria.code,
					quizWeight: doc.evaluationCriteria.quizWeight,
					taskWeight: doc.evaluationCriteria.taskWeight,
					finalExamWeight: doc.evaluationCriteria.finalExamWeight,
				}
			: undefined,

		createdAt: doc.createdAt,
		updatedAt: doc.updatedAt,
	});
}

export function mapToLiteCourseInfoForProgress(
	doc: LiteCourseInfoDocument & {
		academicLevel?: number;
		academicPeriod?: string;
	},
): LiteCourseInfo {
	return new LiteCourseInfo({
		id: doc._id.toString(),
		slug: doc.slug ?? '',
		name: doc.name,
		description: doc.description ?? '',
		image: doc.image ?? '',
		teacherName: doc.teacherName,
		academicLevel: doc.academicLevel ?? 0,
	});
}

import { Course } from '../../domain/entities/course.entity';
import { EnrollmentCodeDocument } from '../schemas/enrollment-code.schema';
import { CourseDocument } from '../schemas/course.schema';
import { LiteCourseInfo } from '../../domain/value-objects/lite-course-info';
import { CourseWithTeacherAndCode, LiteCourseInfoDocument } from '../types/course.types';
import { Unit } from '../../domain/entities/unit.entity';
import { Topic } from '../../domain/entities/topic.entity';
import { Subtopic } from '../../domain/entities/subtopic.entity';

export function mapToDomainCourse(doc: CourseDocument): Course {
	return new Course({
		id: doc.id?.toString?.() || String(doc._id),
		slug: doc.slug ?? '',
		name: doc.name,
		description: doc.description ?? '',
		headerImage: doc.headerImage ?? '',
		isActive: doc.isActive,

		programId: doc.programId?.toString(),
		teacherId: doc.teacherId?.toString?.(),
		teacherName: doc.teacherName ?? 'No asignado',

		enrollmentCodeId: doc.enrollmentCodeId?.toString?.() ?? '',

		academicLevel: doc.academicLevel,
		academicPeriod: doc.academicPeriod ?? '',
		subjectCode: doc.subjectCode ?? '',
		group: doc.group ?? 1,

		evaluationCriteria: doc.evaluationCriteria
			? {
					code: doc.evaluationCriteria.code,
					quizWeight: doc.evaluationCriteria.quizWeight,
					taskWeight: doc.evaluationCriteria.taskWeight,
					finalExamWeight: doc.evaluationCriteria.finalExamWeight,
				}
			: undefined,

		units: (doc.units ?? []).map(
			(u: any) =>
				new Unit({
					...u,
					topics: (u.topics ?? []).map(
						(t: any) =>
							new Topic({
								...t,
								subtopics: (t.subtopics ?? []).map((s: any) => new Subtopic(s)),
							}),
					),
				}),
		),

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
		headerImage: doc.headerImage ?? '',
		isActive: doc.isActive,

		programId: doc.programId?.toString(),
		teacherId: doc.teacherId?.toString?.(),
		teacherName: doc.teacherName == '' ? 'No asignado' : doc.teacherName,

		enrollmentCodeId: code._id?.toString() ?? '',
		enrollmentCode: code.code ?? '',

		academicLevel: doc.academicLevel,
		academicPeriod: doc.academicPeriod ?? '',

		subjectCode: doc.subjectCode ?? '',
		group: doc.group ?? 1,

		evaluationCriteria: doc.evaluationCriteria
			? {
					code: doc.evaluationCriteria.code,
					quizWeight: doc.evaluationCriteria.quizWeight,
					taskWeight: doc.evaluationCriteria.taskWeight,
					finalExamWeight: doc.evaluationCriteria.finalExamWeight,
				}
			: undefined,

		units: (doc.units ?? []).map(
			(u: any) =>
				new Unit({
					_id: u._id,
					...u,
					topics: (u.topics ?? []).map(
						(t: any) =>
							new Topic({
								_id: u._id,
								...t,
								subtopics: (t.subtopics ?? []).map((s: any) => new Subtopic(s)),
							}),
					),
				}),
		),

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
		headerImage: doc.headerImage ?? '',
		enrollmentCodeId: doc.enrollmentCodeId?.toString() ?? '',
		enrollmentCode: doc.enrollmentCode ?? '',
		isActive: doc.isActive,
		programId: doc.programId?.toString(),
		teacherId: doc.teacherId?.toString(),
		teacherName: `${doc.teacherFirstName ?? ''} ${doc.teacherLastName ?? ''}`.trim() || 'No Asignado',

		units: (doc.units ?? []).map(
			(u: any) =>
				new Unit({
					_id: u._id,
					...u,
					topics: (u.topics ?? []).map(
						(t: any) =>
							new Topic({
								_id: u._id,
								...t,
								subtopics: (t.subtopics ?? []).map((s: any) => new Subtopic(s)),
							}),
					),
				}),
		),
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
		headerImage: doc.headerImage ?? '',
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
		slug: doc.slug ?? '',
		name: doc.name,
		description: doc.description ?? '',
		headerImage: doc.headerImage ?? '',
		teacherName: doc.teacherName,
		academicLevel: doc.academicLevel ?? 0,
	});
}

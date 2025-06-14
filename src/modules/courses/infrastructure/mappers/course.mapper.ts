import { Course } from '../../domain/entities/course.entity';
import { EnrollmentCodeDocument } from '../schemas/enrollment-code.schema';
import { CourseDocument } from '../schemas/course.schema';
import { LiteCourseInfo } from '../../domain/value-objects/lite-course-info';
import { CourseWithTeacherAndCode, LiteCourseInfoDocument } from '../types/course.types';
import { Unit } from '../../domain/entities/unit.entity';
import { Topic } from '../../domain/entities/topic.entity';
import { Subtopic } from '../../domain/entities/subtopic.entity';
import { CompletionType, SubtopicType } from '../../domain/enums/subtopic-type.enum';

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
			(doc.units as any[])?.map((unit) => {
				return new Unit({
					_id: unit._id?.toString?.(),
					slug: unit.slug,
					title: unit.title,
					description: unit.description,
					order: unit.order,
					completed: unit.completed,
					topics:
						(unit.topics as any[])?.map((topic) => {
							return new Topic({
								_id: topic._id?.toString?.(),
								title: topic.title,
								slug: topic.slug,
								description: topic.description,
								order: topic.order,
								completed: topic.completed,
								subtopics:
									(topic.subtopics as any[])?.map((s) => {
										return new Subtopic({
											_id: s._id?.toString?.(),
											type: s.type as SubtopicType,
											completionType: s.completionType as CompletionType,
											content: s.content,
											videoUrl: s.videoUrl,
											downloadUrl: s.downloadUrl,
											quizId: s.quizId?.toString(),
											completed: s.completed ?? false,
										});
									}) ?? [],
							});
						}) ?? [],
				});
			}) ?? [],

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
			(doc.units as any[])?.map((unit) => {
				return new Unit({
					_id: unit._id?.toString?.(),
					slug: unit.slug,
					title: unit.title,
					description: unit.description,
					order: unit.order,
					completed: unit.completed,
					topics:
						(unit.topics as any[])?.map((topic) => {
							return new Topic({
								_id: topic._id?.toString?.(),
								title: topic.title,
								slug: topic.slug,
								description: topic.description,
								order: topic.order,
								completed: topic.completed,
								subtopics:
									(topic.subtopics as any[])?.map((s) => {
										return new Subtopic({
											_id: s._id?.toString?.(),
											type: s.type as SubtopicType,
											completionType: s.completionType as CompletionType,
											content: s.content,
											videoUrl: s.videoUrl,
											downloadUrl: s.downloadUrl,
											quizId: s.quizId?.toString(),
											completed: s.completed ?? false,
										});
									}) ?? [],
							});
						}) ?? [],
				});
			}) ?? [],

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

import { Types } from 'mongoose';
import { Unit } from 'src/modules/courses/domain/entities/unit.entity';

export type CourseWithTeacherAndCode = {
	_id: Types.ObjectId;
	slug?: string;
	name: string;
	description?: string;
	headerImage?: string;
	isActive: boolean;
	programId: string;
	teacherId: string;
	teacherFirstName?: string;
	teacherLastName?: string;
	units?: Unit[];
	enrollmentCodeId?: Types.ObjectId;
	enrollmentCode?: string;
	academicLevel: number;
	academicPeriod: string;

	evaluationCriteria?: {
		code: string;
		quizWeight: number;
		taskWeight: number;
		finalExamWeight: number;
	};

	createdAt: Date;
	updatedAt: Date;
};

export type LiteCourseInfoDocument = {
	_id: Types.ObjectId;
	slug?: string;
	name: string;
	description?: string;
	headerImage?: string;
	teacherName: string;
	academicLevel?: number;
	academicPeriod?: string;
};

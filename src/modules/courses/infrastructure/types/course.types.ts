import { Types } from 'mongoose';
import { Unit } from 'src/modules/courses/domain/entities/unit.entity';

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

export type LiteCourseInfoDocument = {
	_id: Types.ObjectId;
	name: string;
	description?: string;
	image?: string;
	teacherName: string;
};

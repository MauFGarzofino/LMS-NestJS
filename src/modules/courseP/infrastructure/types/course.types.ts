import { Unidad } from 'src/modules/unidad/domain/unidad.entity';

export type CourseWithTeacherAndCode = {
	id: string; // UUID o ID generado personalizado
	slug?: string;
	name: string;
	description?: string;
	headerImage?: string;
	isActive: boolean;
	programId: string;
	teacherId: string;
	teacherFirstName?: string;
	teacherLastName?: string;
	units?: Unidad[]; // Cambiado a Unidad
	enrollmentCodeId?: string;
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

export type LiteCourseInfo = {
	id: string;
	slug?: string;
	name: string;
	description?: string;
	headerImage?: string;
	teacherName: string;
	academicLevel?: number;
	academicPeriod?: string;
};

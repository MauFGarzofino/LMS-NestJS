export class TaskSubmission {
	id: string;
	taskId: string;
	taskSlug?: string;
	studentId: string;
	courseId: string;
	courseSlug?: string;
	file: string;
	comment?: string;
	score?: number;
	gradedAt?: Date;
	gradedBy?: string;
	createdAt?: Date;
	updatedAt?: Date;

	constructor(props: Partial<TaskSubmission>) {
		this.id = props.id!;
		this.taskId = props.taskId!;
		this.taskSlug = props.taskSlug;
		this.studentId = props.studentId!;
		this.courseId = props.courseId!;
		this.courseSlug = props.courseSlug;
		this.file = props.file!;
		this.comment = props.comment;
		this.score = props.score;
		this.gradedAt = props.gradedAt;
		this.gradedBy = props.gradedBy;
		this.createdAt = props.createdAt ?? new Date();
		this.updatedAt = props.updatedAt ?? new Date();
	}
}

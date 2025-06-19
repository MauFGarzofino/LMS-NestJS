import { TaskSubmission } from '../entities/task-submission.entity';

export interface TaskSubmissionRepositoryInterface {
	create(submission: TaskSubmission): Promise<TaskSubmission>;

	findById(id: string): Promise<TaskSubmission | null>;

	findByTaskAndStudent(taskId: string, studentId: string): Promise<TaskSubmission | null>;

	findManyByTask(taskId: string): Promise<TaskSubmission[]>;

	findManyByStudentInCourse(studentId: string, courseId: string): Promise<TaskSubmission[]>;

	update(submissionId: string, update: Partial<TaskSubmission>): Promise<TaskSubmission>;

	delete(submissionId: string): Promise<void>;

	hasSubmitted(taskId: string, studentId: string): Promise<boolean>;
}

export class Task {
	id: string;
	title: string;
	slug?: string;
	description: string;
	dueDate: Date;
	maxScore: number;
	courseId: string;
	courseSlug?: string;
	unitId?: string;
	unitSlug?: string;
	resources: string[];
	createdBy: string;
	createdAt?: Date;
	updatedAt?: Date;

	constructor(props: Partial<Task>) {
		this.id = props.id!;
		this.title = props.title ?? '';
		this.slug = props.slug;
		this.description = props.description ?? '';
		this.dueDate = props.dueDate ?? new Date();
		this.maxScore = props.maxScore ?? 0;
		this.courseId = props.courseId!;
		this.courseSlug = props.courseSlug;
		this.unitId = props.unitId;
		this.unitSlug = props.unitSlug;
		this.resources = props.resources ?? [];
		this.createdBy = props.createdBy!;
		this.createdAt = props.createdAt ?? new Date();
		this.updatedAt = props.updatedAt ?? new Date();
	}
}

export class SidebarTopicDto {
	slug: string;
	title: string;
	completed: boolean;
	unlocked: boolean;
}

export class SidebarUnitDto {
	slug: string;
	title: string;
	completed: boolean;
	unlocked: boolean;
	topics: SidebarTopicDto[];
}

export class SidebarCourseDto {
	slug: string;
	name: string;
	units: SidebarUnitDto[];
}

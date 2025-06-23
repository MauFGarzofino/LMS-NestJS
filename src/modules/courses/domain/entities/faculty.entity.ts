export class Faculty {
	id?: string;
	name: string;
	shortName: string;
	shieldUrl?: string;
	isActive: boolean;

	constructor(props: Partial<Faculty>) {
		this.id = props.id;
		this.name = props.name ?? '';
		this.shortName = props.shortName ?? '';
		this.shieldUrl = props.shieldUrl;
		this.isActive = props.isActive ?? true;
	}
}

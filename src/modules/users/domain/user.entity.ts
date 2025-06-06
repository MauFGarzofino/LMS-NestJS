export class User {
	id: string;
	firstName: string;
	lastName: string;
	email: string;
	photoUrl?: string;
	ci: string;
	cu?: string;
	birthDate: string;
	password: string;
	roles: string[];
	phone?: string;
	city?: string;
	country?: string;
	isActive: boolean;
	createdAt: Date;
	updatedAt: Date;
	deletedAt?: Date;

	constructor(partial: Partial<User>) {
		this.id = partial.id ?? '';
		this.firstName = partial.firstName ?? '';
		this.lastName = partial.lastName ?? '';
		this.email = partial.email ?? '';
		this.photoUrl = partial.photoUrl;
		this.ci = partial.ci ?? '';
		this.cu = partial.cu;
		this.birthDate = partial.birthDate ?? '';
		this.password = partial.password ?? '';
		this.roles = partial.roles ?? [];
		this.phone = partial.phone;
		this.city = partial.city;
		this.country = partial.country;
		this.isActive = partial.isActive ?? true;
		this.createdAt = partial.createdAt ?? new Date();
		this.updatedAt = partial.updatedAt ?? new Date();
		this.deletedAt = partial.deletedAt;
	}

	get fullName(): string {
		return `${this.firstName} ${this.lastName}`;
	}
}

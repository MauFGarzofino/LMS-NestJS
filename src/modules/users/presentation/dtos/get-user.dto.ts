import { Expose } from 'class-transformer';

export class GetUserDto {
	@Expose()
	id: string;

	@Expose()
	firstName: string;

	@Expose()
	lastName: string;

	@Expose()
	email: string;

	@Expose()
	photoUrl: string;

	@Expose()
	ci: string;

	@Expose()
	cu: string;

	@Expose()
	birthDate: Date;

	@Expose()
	roles: string[];

	@Expose()
	phone: string;

	@Expose()
	city: string;

	@Expose()
	country: string;

	@Expose()
	isActive: boolean;

	@Expose()
	createdAt: Date;

	@Expose()
	updatedAt: Date;
	
	@Expose()
	defaultPaswoord: boolean;

	@Expose()
	programId: string[];
}

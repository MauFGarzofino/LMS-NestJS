import { Expose } from 'class-transformer';

export class GetFacultyDto {
	@Expose()
	id: string;

	@Expose()
	name: string;

	@Expose()
	shortName: string;

	@Expose()
	shieldUrl?: string;

	@Expose()
	isActive: boolean;
}

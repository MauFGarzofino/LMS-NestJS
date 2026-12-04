import { Expose } from 'class-transformer';

export class GetFacultyDto {
	@Expose()
	id: string;

	@Expose()
	name: string;

	@Expose()
	shortName: string;

	@Expose()
	shieldImage?: string;

	@Expose()
	isActive: boolean;
}

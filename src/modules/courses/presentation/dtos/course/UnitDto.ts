import { Expose } from 'class-transformer';

export class UnitDto {
	@Expose()
	id: string;

	@Expose()
	title: string;

	@Expose()
	order: number;

	@Expose()
	description?: string;
}

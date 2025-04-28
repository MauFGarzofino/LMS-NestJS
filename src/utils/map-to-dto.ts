import { plainToInstance } from 'class-transformer';

export function mapToDto<T, U>(entity: T, dtoClass: new () => U): U {
	return plainToInstance(dtoClass, entity, {
		excludeExtraneousValues: true,
	});
}

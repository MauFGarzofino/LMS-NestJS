import { Transform } from 'class-transformer';
import { IsArray, IsOptional, IsString } from 'class-validator';

export class CreateFileResourceDto {
	@Transform(({ value }) => {
		if (typeof value === 'string') {
			try {
				const parsed = JSON.parse(value);
				if (Array.isArray(parsed)) return parsed;
			} catch {
				return value.split(',').map((s) => s.trim());
			}
		}
		if (Array.isArray(value)) return value;
		return [];
	})
	@IsOptional()
	@IsArray()
	@IsString({ each: true })
	title?: string[];

	@Transform(({ value }) => {
		if (typeof value === 'string') {
			try {
				const parsed = JSON.parse(value);
				if (Array.isArray(parsed)) return parsed;
			} catch {
				return value.split(',').map((s) => s.trim());
			}
		}
		if (Array.isArray(value)) return value;
		return [];
	})
	@IsOptional()
	@IsArray()
	@IsString({ each: true })
	description?: string[];
}

import { Transform } from 'class-transformer';
import {
	IsEmail,
	IsNotEmpty,
	IsString,
	MinLength,
	IsBoolean,
	IsArray,
	MaxLength,
	IsEnum,
	IsOptional,
} from 'class-validator';
import { IsRealDateString } from 'src/utils/decorator/isRealDateString';
import { lowerCaseTransformer } from 'src/utils/transformers/lower-case.transformer';
import { trimTransformer } from 'src/utils/transformers/trim.transformer';
import { UserRole } from '../../infrastructure/schemas/User.schema';

export class CreateUserDto {
	@IsNotEmpty()
	@Transform(trimTransformer)
	@IsString()
	firstName: string;

	@IsNotEmpty()
	@Transform(trimTransformer)
	@IsString()
	lastName: string;

	@IsNotEmpty()
	@Transform(lowerCaseTransformer)
	@IsEmail()
	email: string;

	@IsNotEmpty()
	@IsString()
	@MinLength(7)
	@MaxLength(10)
	ci: string;

	@IsNotEmpty()
	@IsString()
	@IsRealDateString({
		message: 'dob must be a real date in the format YYYY-MM-DD',
	})
	dob: string;

	@IsNotEmpty()
	@MinLength(6)
	password: string;

	@IsArray()
	@IsEnum(UserRole, {
		each: true,
		message: 'Cada rol debe ser un valor válido del sistema.',
	})
	roles: string[];

	@IsBoolean()
	@IsOptional()
	isActive?: boolean = true;
}

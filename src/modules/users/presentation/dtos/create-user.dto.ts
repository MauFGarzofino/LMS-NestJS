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
import { IsRealDateString } from 'src/utils/decorator/real-date-string.decorator';
import { lowerCaseTransformer } from 'src/utils/transformers/lower-case.transformer';
import { trimTransformer } from 'src/utils/transformers/trim.transformer';
import { UserRole } from '../../infrastructure/schemas/User.schema';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
	@IsNotEmpty()
	@Transform(trimTransformer)
	@IsString()
	@ApiProperty({ example: 'Nombre 1' })
	firstName: string;

	@IsNotEmpty()
	@Transform(trimTransformer)
	@IsString()
	@ApiProperty({ example: 'Apellido 1' })
	lastName: string;

	@IsNotEmpty()
	@Transform(lowerCaseTransformer)
	@IsEmail()
	@ApiProperty({ example: 'estudiante@usfx.bo' })
	email: string;

	@IsNotEmpty()
	@IsString()
	@MinLength(7)
	@MaxLength(10)
	@ApiProperty({ example: '987654321', minLength: 7, maxLength: 10 })
	ci: string;

	@IsNotEmpty()
	@IsString()
	@IsRealDateString({
		message: 'dob must be a real date in the format YYYY-MM-DD',
	})
	@ApiProperty({ example: '2003-12-01', description: 'Formato YYYY-MM-DD' })
	dob: string;

	@IsNotEmpty()
	@MinLength(6)
	@ApiProperty({ example: 'password123', minLength: 6 })
	password: string;

	@ApiProperty({
		example: ['student'],
		enum: UserRole,
		isArray: true,
		description: 'Roles del usuario',
	})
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

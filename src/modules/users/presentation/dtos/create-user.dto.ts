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
import { lowerCaseArrayTransformer, lowerCaseTransformer } from 'src/utils/transformers/lower-case.transformer';
import { trimTransformer } from 'src/utils/transformers/trim.transformer';
import { UserRole } from '../../infrastructure/schemas/User.schema';
import { ApiProperty } from '@nestjs/swagger';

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

	@IsOptional()
	@ApiProperty({ example: 'https://example.com/profile.jpg', required: false })
	photoUrl?: string;

	@IsNotEmpty()
	@IsString()
	@MinLength(7)
	@MaxLength(10)
	@ApiProperty({ example: '987654321', minLength: 7, maxLength: 10 })
	ci: string;

	@IsOptional()
	@IsString()
	@ApiProperty({ example: '45-2342', required: false })
	cu?: string;

	@IsNotEmpty()
	@IsString()
	@IsRealDateString({
		message: 'birthDate debe tener formato YYYY-MM-DD',
	})
	@ApiProperty({ example: '2003-12-01', description: 'Formato YYYY-MM-DD' })
	birthDate: string;

	@IsNotEmpty()
	@MinLength(6)
	@ApiProperty({ example: 'password123', minLength: 6 })
	password: string;

	@IsArray()
	@IsEnum(UserRole, {
		each: true,
		message: 'Cada rol debe ser un valor válido del sistema.',
	})
	@ApiProperty({
		example: ['student'],
		enum: UserRole,
		isArray: true,
		description: 'Roles del usuario',
	})
	@Transform(lowerCaseArrayTransformer)
	roles: string[];

	@IsOptional()
	@IsString()
	@ApiProperty({ example: '67924321', required: false })
	phone?: string;

	@IsOptional()
	@IsString()
	@ApiProperty({ example: 'Sucre', required: false })
	city?: string;

	@IsOptional()
	@IsString()
	@ApiProperty({ example: 'Bolivia', required: false })
	country?: string;

	@IsOptional()
	@IsBoolean()
	@ApiProperty({ example: true, required: false })
	isActive?: boolean = true;
}

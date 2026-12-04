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
	IsDateString,
	IsNumber,
	IsMongoId,
	ValidateIf,
	IsUUID,
	Matches,
} from 'class-validator';
import { IsRealDateString } from 'src/utils/decorator/real-date-string.decorator';
import { lowerCaseArrayTransformer, lowerCaseTransformer } from 'src/utils/transformers/lower-case.transformer';
import { trimTransformer } from 'src/utils/transformers/trim.transformer';
import { UserRole, Gender, AcademicDegree } from '../../infrastructure/schemas/User.schema';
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


	// Decorador photoUrl y propiedad
	@ApiPropertyOptional({
		type: String,
		format: 'binary',
		description: 'Foto del usuario',
	})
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

	// @IsNotEmpty()
	// @MinLength(6)
	// @ApiProperty({ example: 'password123', minLength: 6 })
	// password: string;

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
	@Transform(({ value }) => value === 'true')
	isActive?: boolean = true;

	//Decorador Genero y propiedad
	@IsEnum(Gender, {
		each: true,
		message: 'El género debe ser uno de los valores permitidos: masculino, femenino, otro.',
	})
	@ApiProperty({
		example: 'masculino',
		enum: Gender,
		isArray: false,
		description: 'Género del usuario',
	})
	gender: Gender;

	//Decorador profesion y propiedad
	@IsOptional()
	@IsString()
	@ApiProperty({
		example: 'Ingeniería de Sistemas',
		required: false,
	})
	profession?: string;

	//Decorador profesional y propiedad
	@IsBoolean()
	@ApiProperty({
		example: true,
		description: 'Indica si el usuario es profesional',
		required: true
	})
	@Transform(({ value }) => value === 'true')
	professional: boolean;

	//Decorador especialidad y propiedad
	@IsOptional()
	@IsString()
	@ApiProperty({
		example: 'Especialidad en IA',
		required: false,
		description: 'Especialidad del usuario',
	})
	specialty?: string;

	//Decorador Grado académico y propiedad
	@IsOptional()
	@IsEnum(AcademicDegree, {
		message: 'El grado académico debe ser uno de los valores permitidos: licenciatura, maestría, doctorado.',
	})
	@ApiPropertyOptional({
		example: 'Highschool',
		enum: AcademicDegree,
		isArray: false,
		description: 'Grado académico del usuario',
	})
	academicDegree?: AcademicDegree;

	//Decorador otros titulos y propiedad
	@IsOptional()
	@IsArray({
		message: 'Los otros titulos deben ser un arreglo de cadena'
	})
	@IsString({
		each: true,
		message: 'Cada titulo debe ser una cada de texto'
	})
	@ApiPropertyOptional({
		type: [String],
		description: 'Otros títulos del usuario',
		example: ['Diploma en Programación', 'Certificación en Bases de Datos'],
	})
	@Transform(({ value }) =>
		typeof value === 'string' ? value.split(',').map((v) => v.trim()) : value
	)
	otherDegrees?: string[];

	//Decorador colegio y propiedad
	@IsOptional()
	@IsString()
	@ApiProperty({
		example: 'Colegio Don Bosco',
		required: false,
		description: 'Nombre del colegio donde se obtuvo el diploma de bachiller',
	})
	highSchool?: string;

	//Decorador de fecha de titulo
	@Transform(({ value }) => value === '' ? undefined : value)
	@IsOptional()
	@ValidateIf((_, value) => value !== '')
	@IsDateString({}, {
		message: 'degreeDate debe tener formato YYYY-MM-DD',
	})
	@ApiPropertyOptional({
		type: String,
		format: 'date',
		example: '2025-06-15',
		description: 'Fecha que se obtuvo el título de bachiller',
	})
	degreeDate?: string | Date;

	//Decorador de url del diploma de bachiller
	@ApiPropertyOptional({
		type: 'string',
		format: 'binary',
		description: 'Diploma de bachiller escaneado (formato imagen o PDF)',
	})
	highSchoolDiplomaUrl?: string;

	//Decorador de semestre y propiedad
	@IsOptional()
	@IsNumber({}, {
		message: 'semester debe ser un número entero',
	})
	@ApiPropertyOptional({
		example: 1,
		description: 'Semestre del usuario, por defecto es 1',
	})
	@Transform(({ value }) => parseInt(value, 10))
	semester?: number = 1;

	@IsOptional()
	@IsArray({ message: 'Debe ser un arreglo de IDs de programa' })
	@Matches(/^[A-Za-z0-9]{5}_PROGRAMA_[A-Za-z0-9]{10}$/, {
		each: true,
		message: 'Cada elemento debe tener el formato: XXXXX_PROGRAMA_XXXXXXXXXX',
	})
	@Transform(({ value }) => {
		if (typeof value === 'string') {
			return value === '' ? undefined : value.split(',').map((v) => v.trim());
		}
		return value;
	})
	@ApiPropertyOptional({
		type: [String],
		description: 'Lista de IDs de programas asociados al usuario',
		example: ['ABCDE_PROGRAMA_KLMNOPQRST'],
	})
	programId?: string[];


}

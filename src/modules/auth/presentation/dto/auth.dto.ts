import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsString } from 'class-validator';
import { lowerCaseTransformer } from 'src/utils/transformers/lower-case.transformer';

export class AuthPayloadDto {
	@ApiProperty({ example: 'estudiante@usfx.bo' })
	@IsEmail({}, { message: 'Invalid email format' })
	@Transform(lowerCaseTransformer)
	email: string;

	@ApiProperty({ example: 'password' })
	@IsString()
	password: string;
}

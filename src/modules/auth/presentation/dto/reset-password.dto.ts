import { IsEmail, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ResetPasswordDto {
	@ApiProperty({ example: 'usuario@ejemplo.com' })
	@IsEmail()
	email: string;

	@ApiProperty({ example: '123456' })
	@IsString()
	@Length(6, 6)
	code: string;

	@ApiProperty({ example: 'nuevaClave123' })
	@IsString()
	@Length(6, 32)
	newPassword: string;
}

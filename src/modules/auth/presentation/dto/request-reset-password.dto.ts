import { IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RequestResetPasswordDto {
	@ApiProperty({ example: 'usuario@ejemplo.com' })
	@IsEmail()
	email: string;
}

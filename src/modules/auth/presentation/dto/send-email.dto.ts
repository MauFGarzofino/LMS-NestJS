import { IsEmail, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SendEmailDto {
	@ApiProperty()
	@IsEmail()
	to: string;

	@ApiProperty()
	@IsString()
	subject: string;

	@ApiProperty()
	@IsString()
	html: string;

	@ApiProperty({ required: false })
	@IsOptional()
	@IsString()
	text?: string;
}

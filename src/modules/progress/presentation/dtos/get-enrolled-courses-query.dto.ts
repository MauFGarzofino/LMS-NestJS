import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class GetEnrolledCoursesQueryDto {
	@ApiProperty({ required: true })
	@IsString()
	@IsNotEmpty()
	programId: string;
}

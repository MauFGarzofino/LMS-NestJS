import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty,     IsUUID } from 'class-validator';

export class AssignTeacherDto {
	@ApiProperty({ example: '665e9c13c8491e30ddf6e7b1', description: 'ID del docente a asignar' })
	@IsNotEmpty()
	// ...
    @IsUUID('4', { message: 'Debe proporcionar un UUID válido' })
    teacherId: string;
}

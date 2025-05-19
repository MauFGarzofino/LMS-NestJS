import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';
import { Match } from 'src/utils/decorator/match.decorator';

export class NewPasswordDto {
	@ApiProperty({ example: 'NuevaContraseñaSegura123', description: 'Nueva contraseña del usuario' })
	@IsString()
	@MinLength(6)
	newPassword: string;

	@ApiProperty({ example: 'NuevaContraseñaSegura123', description: 'Confirmación de la nueva contraseña' })
	@IsString()
	@Match('newPassword', { message: 'Las contraseñas no coinciden' })
	confirmPassword: string;
}

import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { Match } from 'src/utils/decorator/match.decorator';

export class ChangePasswordDto {
	@ApiProperty({
		example: 'MiContraseñaActual123',
		description: 'Contraseña actual del usuario',
	})
	@IsString()
	currentPassword: string;

	@ApiProperty({
		example: 'NuevaContraseñaSegura456',
		description: 'Nueva contraseña que desea establecer',
	})
	@IsString()
	newPassword: string;

	@ApiProperty({
		example: 'NuevaContraseñaSegura456',
		description: 'Confirmación de la nueva contraseña',
	})
	@IsString()
	@Match('newPassword', { message: 'Las contraseñas no coinciden' })
	confirmPassword: string;
}

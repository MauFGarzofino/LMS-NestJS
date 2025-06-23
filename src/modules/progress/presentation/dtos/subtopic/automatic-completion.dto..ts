import { ApiPropertyOptional } from '@nestjs/swagger';

export class AutomaticCompletionPayloadDto {
	@ApiPropertyOptional({ description: 'Payload vacío para completado automático' })
	payload?: never;
}

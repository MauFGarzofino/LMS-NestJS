import { ApiProperty } from '@nestjs/swagger';

export class DownloadCompletionPayloadDto {
	@ApiProperty({ type: 'string', example: 'https://servidor.com/archivo.pdf' })
	payload: {
		downloadUrl: string;
	};
}

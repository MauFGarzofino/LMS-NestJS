import { Catch, ExceptionFilter, ArgumentsHost, HttpStatus } from '@nestjs/common';
import { MulterError } from 'multer';
import { Response } from 'express';

@Catch(MulterError)
export class MulterExceptionFilter implements ExceptionFilter {
	catch(exception: MulterError, host: ArgumentsHost) {
		const ctx = host.switchToHttp();
		const response = ctx.getResponse<Response>();

		let message = 'Error al subir el archivo';
		let status = HttpStatus.BAD_REQUEST;

		if (exception.code === 'LIMIT_FILE_SIZE') {
			message = 'El archivo excede el tamaño máximo permitido.';
			status = HttpStatus.PAYLOAD_TOO_LARGE;
		}

		response.status(status).json({
			statusCode: status,
			message,
			error: 'UploadError',
		});
	}
}

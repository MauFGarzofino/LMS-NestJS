import {
	Injectable,
	NestInterceptor,
	ExecutionContext,
	CallHandler,
	HttpException,
	HttpStatus,
	UnprocessableEntityException,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ErrorResponse } from './dtos/error-response.dto';
import mongoose from 'mongoose';

@Injectable()
export class ErrorResponseInterceptor implements NestInterceptor {
	intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
		return next.handle().pipe(
			catchError((error) => {
				console.log(`Error: ${error}`);
				// Error Mongoose (ObjectId mal formado)
				if (error instanceof mongoose.Error.CastError && error.path === '_id') {
					const errorResponse = new ErrorResponse({
						statusCode: HttpStatus.BAD_REQUEST,
						message: 'ID inválido en la solicitud.',
						error: 'InvalidIdFormat',
					});
					return throwError(() => new HttpException(errorResponse, 400));
				}

				if (error instanceof UnprocessableEntityException) {
					const status = error.getStatus();
					const response = error.getResponse();

					console.log('🔍 VALIDATION ERROR RESPONSE:', response);

					let details: any;

					if (typeof response === 'object' && response !== null) {
						details = (response as any).errors ?? (response as any).message;
					}

					const errorResponse = new ErrorResponse({
						statusCode: status,
						message: 'Error de validación de datos.',
						error: 'ValidationError',
						details,
					});

					return throwError(() => new HttpException(errorResponse, status));
				}

				// Error Mongoose (duplicados)
				if (error.code === 11000 && error.name === 'MongoServerError') {
					const field = Object.keys(error.keyPattern || {})[0];
					const errorResponse = new ErrorResponse({
						statusCode: HttpStatus.CONFLICT,
						message: `Ya existe un registro con el mismo valor en '${field}'`,
						error: 'DuplicateKeyError',
					});
					return throwError(() => new HttpException(errorResponse, 409));
				}

				// Errores esperados (NotFound, BadRequest, etc.)
				if (error instanceof HttpException) {
					const status = error.getStatus();
					const response = error.getResponse();

					let message = error.message;
					let details: any;

					if (typeof response === 'object' && response !== null) {
						message = (response as any).message ?? error.message;
						details = (response as any).details;
					}

					const errorResponse = new ErrorResponse({
						statusCode: status,
						message,
						error: error.name,
						details,
					});

					return throwError(() => new HttpException(errorResponse, status));
				}

				const errorResponse = new ErrorResponse({
					statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
					message: 'Error interno del servidor',
					error: 'UnexpectedError',
					details:
						process.env.NODE_ENV === 'development' ? error?.message : undefined,
				});

				return throwError(() => new HttpException(errorResponse, 500));
			}),
		);
	}
}

import { HttpStatus } from '@nestjs/common';
import { PaginationInfo } from './pagination-response.dto';

export class ApiResponse<T> {
    statusCode: number;
    message: string;
    data: T;

    constructor(data: T, message = "Success", statusCode = HttpStatus.OK) {
        this.statusCode = statusCode;
        this.message = message;
        this.data = data;
    }
}
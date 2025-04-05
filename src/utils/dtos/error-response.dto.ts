export class ErrorResponse {
    statusCode: number;
    message: string;
    error: string;
    details?: any;

    constructor(params: {
        statusCode: number;
        message: string;
        error: string;
        details?: any;
    }) {
        this.statusCode = params.statusCode;
        this.message = params.message;
        this.error = params.error;
        this.details = params.details;
    }
}

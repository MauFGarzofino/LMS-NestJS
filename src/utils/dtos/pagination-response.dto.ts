export class PaginationInfo {
    page: number;
    limit: number;
    totalCount: number;
    pageCount: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    next?: string | null;
    previous?: string | null;
}

export class PaginatedApiResponse<T> {
    statusCode: number;
    message: string;
    data: T[];
    info: PaginationInfo;

    constructor(params: {
        results: T[];
        info: PaginationInfo;
        message?: string;
        statusCode?: number;
    }) {
        this.statusCode = params.statusCode ?? 200;
        this.message = params.message ?? "Success";
        this.data = params.results;
        this.info = params.info;
    }
}

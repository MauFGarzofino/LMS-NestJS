import { PaginationInfo } from "./dtos/pagination-response.dto";

export function buildPaginationInfo(
    page: number,
    limit: number,
    totalCount: number,
    baseUrl: string
): PaginationInfo {
    const pageCount = Math.ceil(totalCount / limit);

    return {
        page,
        limit, // Máximo de elementos por página (la última puede tener menos)
        totalCount, // Total de elementos en TODA la colección
        pageCount, // Total de páginas necesarias (con ese máximo de elementos por página)
        next: page < pageCount ? `${baseUrl}?page=${page + 1}&limit=${limit}` : null,
        previous: page > 1 ? `${baseUrl}?page=${page - 1}&limit=${limit}` : null,
    };
}
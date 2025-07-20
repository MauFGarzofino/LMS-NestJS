import { Unidad } from '../../domain/unidad.entity';
import { GetUnidadDto } from '../dtos/get-unidad.dto';

export function mapToGetUnidadDto(unidad: Unidad): GetUnidadDto {
    const { id, title, slug, description, order, courseId } = unidad;
    return { id, title, slug, description, order, courseId };
}
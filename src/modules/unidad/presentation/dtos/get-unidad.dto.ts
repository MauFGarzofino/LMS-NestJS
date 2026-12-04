import { Expose, Type } from 'class-transformer';
export class GetUnidadDto {

  @Expose()
  id: string;

  @Expose()
  title: string;

  @Expose()
  slug: string;

  @Expose()
  description?: string;

  @Expose()
  order: number;

  @Expose()
  courseId: string;
}





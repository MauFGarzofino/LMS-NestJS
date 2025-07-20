export class GetTopicDto {
  id: string;
  title: string;
  slug: string;
  description?: string;
  order: number;
  unidadId: string;
}
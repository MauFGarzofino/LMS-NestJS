export class Major {
    id?: string; //opcional ya que no es un documento independiente
    name: string;
    description?: string;
    image?: string;
    courses: string[];
    isActive?: boolean;
    createdAt?: Date;
    lastUpdated?: Date;
}
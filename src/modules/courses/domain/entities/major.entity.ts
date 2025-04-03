export class MajorConfiguration {
    color?: string;
    domain?: string;
    adminId?: string;
}

export class Major {
    _id?: string;
    name: string;
    facultadNombre: string;
    description?: string;
    image?: string;
    isActive: boolean;

    // TIene incrustado el documento configuración
    configuration?: MajorConfiguration;

    // Relación lógica
    courseIds?: string[];

    createdAt?: Date;
    updatedAt?: Date;
}
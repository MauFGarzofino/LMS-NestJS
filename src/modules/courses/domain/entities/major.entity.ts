export class MajorConfiguration {
    color?: string;
    domain?: string;
    adminId?: string;
}

export class Major {
    id: string;
    name: string;
    facultyName: string;
    code: string;
    description?: string;
    image?: string;
    isActive?: boolean;

    // TIene incrustado el documento configuración
    configuration?: MajorConfiguration;

    // Relación lógica
    courseIds?: string[];

    createdAt: Date;
    updatedAt: Date;

    constructor(partial: Partial<Major>) {
        this.id = partial.id ?? '';
        this.name = partial.name ?? '';
        this.facultyName = partial.facultyName ?? '';
        this.code = partial.code ?? '';
        this.description = partial.description ?? '';
        this.image = partial.image ?? '';
        this.isActive = partial.isActive ?? true;
        this.configuration = partial.configuration ?? {};
        this.courseIds = partial.courseIds ?? [];
        this.createdAt = partial.createdAt ?? new Date();
        this.updatedAt = partial.updatedAt ?? new Date();
    }
}
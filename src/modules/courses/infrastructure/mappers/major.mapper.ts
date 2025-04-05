import { Major } from "../../domain/entities/major.entity";
import { MajorDocument } from "../schemas/major.schema";

export function mapToDomainMajor(doc: MajorDocument): Major {
    const major = new Major({
        id: doc.id?.toString?.() || String(doc._id),
        name: doc.name,
        description: doc.description,
        facultyName: doc.facultyName,
        code: doc.code,
        image: doc.image,
        isActive: doc.isActive,
        createdAt: doc.createdAt ? new Date(doc.createdAt) : new Date(),
        updatedAt: doc.updatedAt ? new Date(doc.updatedAt) : new Date(),
    });

    return major
}
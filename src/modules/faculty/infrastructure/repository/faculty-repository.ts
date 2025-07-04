import { InjectRepository } from "@nestjs/typeorm";
import { IFacultyRepository } from "../../domain/faculty-repository";
import { Faculty } from "../../domain/faculty.entity";
import { PaginationResult } from "src/utils/types/pagination-result.interface";
import { Repository } from "typeorm";
import { Injectable, NotFoundException } from "@nestjs/common";

@Injectable()
export class FacultyRepository implements IFacultyRepository {
    constructor(
        @InjectRepository(Faculty)
        private readonly facultyRepo: Repository<Faculty>
    ) { }
    async findAll({
        page,
        limit,
    }: {
        page: number;
        limit: number;
    }): Promise<PaginationResult<Faculty>> {
        const [results, totalCount] = await this.facultyRepo.findAndCount({
            where: { isActive: true },
            order: { createdAt: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });

        return {
            results,
            totalCount,
        };
    }

    async findByShortName(shortName: string): Promise<Faculty> {
        const faculty = await this.facultyRepo.findOne({ where: { shortName } });
        if (!faculty) throw new NotFoundException('Facultad no encontrada o desactivada');
        return faculty;
    }

    async findById(id: string): Promise<Faculty> {
        const faculty = await this.facultyRepo.findOne({ where: { id } });

        if (!faculty) throw new NotFoundException('Facultad no encontrada o desactivada');

        return faculty;
    }

    async create(faculty: Faculty): Promise<Faculty> {
        const created = await this.facultyRepo.save(faculty);
        return created;
    }

    async update(shortName: string, faculty: Partial<Faculty>): Promise<Faculty> {
        const existing = await this.facultyRepo.findOne({ where: { shortName } });

        if (!existing) {
            throw new NotFoundException('Facultad no encontrada');
        }

        const filteredChanges = Object.fromEntries(
            Object.entries(faculty).filter(([_, value]) => value !== undefined)
        );

        Object.assign(existing, filteredChanges);
        return await this.facultyRepo.save(existing);
    }

    async softDelete(shortName: string): Promise<Faculty> {
        const faculty = await this.facultyRepo.findOne({ where: { shortName } });

        if (!faculty) {
            throw new NotFoundException('Facultad no encontrada');
        }

        await this.facultyRepo.softDelete({ shortName });

        return { ...faculty, deletedAt: new Date() };
    }

    async existsByShortName(shortName: string): Promise<boolean> {
        const count = await this.facultyRepo.count({
            where: { shortName },
        });

        return count > 0;
    }
}
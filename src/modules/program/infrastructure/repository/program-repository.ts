import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { IProgramsRepository } from "../../domain/program-repository";
import { PaginationResult } from "src/utils/types/pagination-result.interface";
import { Program } from "../../domain/program.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { In, Repository } from "typeorm";

@Injectable()
export class ProgramRepository implements IProgramsRepository {
    constructor(
        @InjectRepository(Program)
        private readonly programRepo: Repository<Program>
    ) { }

    async findAll({ page, limit }: { page: number; limit: number }): Promise<PaginationResult<Program>> {
        const [results, totalCount] = await this.programRepo.findAndCount({
            where: { isActive: true },
            skip: (page - 1) * limit,
            take: limit,
            order: { name: 'ASC' }, // orden alfabetico
        });

        return {
            results: results,
            totalCount,
        };
    }

    async findById(id: string): Promise<Program> {
        const program = await this.programRepo.findOne({
            where: { id, isActive: true },
        });

        if (!program) {
            throw new NotFoundException('Programa no encontrado');
        }

        return program;
    }

    async create(program: Program): Promise<Program> {
        const created = this.programRepo.create({
            name: program.name,
            acronym: program.acronym,
            description: program.description,
            headerImage: program.headerImage,
            isActive: program.isActive,
            facultyId: program.facultyId,
            programType: program.programType,
            postgraduateLevel: program.postgraduateLevel,
            studyModality: program.studyModality,
        });

        return await this.programRepo.save(created);
    }

    async update(acronym: string, changes: Partial<Program>): Promise<Program> {
        const existing = await this.programRepo.findOne({ where: { acronym } });
        if (!existing) throw new NotFoundException('Programa no encontrado');

        const filteredChanges = Object.fromEntries(
            Object.entries(changes).filter(([_, value]) => value !== undefined)
        );

        Object.assign(existing, filteredChanges);
        return await this.programRepo.save(existing);
    }

    async softDelete(acronym: string): Promise<Program> {
        const existing = await this.programRepo.findOne({ where: { acronym } });

        if (!existing) throw new NotFoundException('Programa no encontrado');
        if (!existing.isActive) throw new BadRequestException('Ya fue desactivado');

        existing.isActive = false;
        existing.name = `${existing.name}_deleted_$`;
        existing.acronym = `${existing.acronym}_deleted_$`;

        const updated = await this.programRepo.save(existing);
        return updated;
    }

    async findProgramsByStudent(userId: string): Promise<Array<{ acronym: string; name: string }>> {
        // const progresses = await this.progressRepo.find({
        //     where: { userId },
        //     select: ['programId'],
        // });

        // if (!progresses.length) return [];

        // const programIds = [...new Set(progresses.map(p => p.programId))];

        // const programs = await this.programRepo.find({
        //     where: {
        //         id: In(programIds),
        //         isActive: true,
        //     },
        //     select: ['name', 'acronym'],
        // });

        // return programs.map(p => ({
        //     name: p.name,
        //     acronym: p.acronym,
        // }));
        return [
            { acronym: "DUMMY1", name: "Dummy Program 1" },
            { acronym: "DUMMY2", name: "Dummy Program 2" },
        ];
    }

    async existsByAcronym(acronym: string): Promise<boolean> {
        const count = await this.programRepo.count({
            where: { acronym },
        });
        return count > 0;
    }

    async findAllOptions(): Promise<Array<{ acronym: string; name: string }>> {
        const programs = await this.programRepo.find({
            select: ['acronym', 'name'],
            where: { isActive: true },
        });

        return programs.map((p) => ({ acronym: p.acronym, name: p.name }));
    }

    async findByAcronym(acronym: string): Promise<Program | null> {
        const result = await this.programRepo.findOne({
            where: { acronym, isActive: true },
        });

        if (!result) return null;

        return new Program({
            ...result,
            id: result.id,
            facultyId: result.facultyId,
        });
    }
}
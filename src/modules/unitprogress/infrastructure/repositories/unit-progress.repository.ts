    // src/module/unitprogress/infrastructure/repositories/unit-progress.repository.ts

    import { Injectable, NotFoundException } from '@nestjs/common';
    import { InjectRepository } from '@nestjs/typeorm';
    import { Repository } from 'typeorm';
    import { UnitProgress } from '../../domain/unit-progress.entity';
    import { UnitProgressRepository as IUnitProgressRepository } from '../../domain/unit-progress.repository';
    import { PaginationResult } from 'src/utils/types/pagination-result.interface';
    import { filterDefinedFields } from 'src/utils/filter-defined-fileds';

    @Injectable()
    export class UnitProgressRepository implements IUnitProgressRepository {
    constructor(
        @InjectRepository(UnitProgress)
        private readonly repository: Repository<UnitProgress>,
    ) {}

    async findAll(page = 1, limit = 10): Promise<PaginationResult<UnitProgress>> {
        const skip = (page - 1) * limit;

        const [results, totalCount] = await this.repository.findAndCount({
        skip,
        take: limit,
        });

        return { results, totalCount };
    }

    async findOne(unitId: string): Promise<UnitProgress> {
        const progress = await this.repository.findOne({ where: { unit_id: unitId } });
        if (!progress) throw new NotFoundException('UnitProgress not found');
        return progress;
    }

    async create(option: Partial<UnitProgress>): Promise<UnitProgress> {
        const newProgress = this.repository.create(option);
        return this.repository.save(newProgress);
    }

    async update(unitId: string, partial: Partial<UnitProgress>): Promise<UnitProgress> {
        await this.repository.update({ unit_id: unitId }, filterDefinedFields(partial));
        return this.findOne(unitId);
    }

    async delete(unitId: string): Promise<void> {
        const progress = await this.findOne(unitId);
        await this.repository.remove(progress);
    }

    // async findByUnitIdAndProgressId(unitId: string, progressId: string): Promise<UnitProgress | null> {
    //     return await this.repository.findOne({
    //     where: {
    //         unit_id: unitId,
    //         progress: { id: progressId },
    //     },
    //     relations: ['unit', 'progress'],
    //     });
    // }

    // async findAllByProgressId(progressId: string): Promise<UnitProgress[]> {
    //     return await this.repository.find({
    //     where: {
    //         progress: { id: progressId },
    //     },
    //     relations: ['unit', 'progress'],
    //     });
    // }
    }

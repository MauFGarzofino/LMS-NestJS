// src/module/unitprogress/application/unit-progress.service.ts

import { Injectable, NotFoundException } from '@nestjs/common';
import { UnitProgressRepository } from '../domain/unit-progress.repository';
import { UnitProgress } from '../domain/unit-progress.entity';
import { CreateUnitProgressDto } from '../presentation/dtos/create-unit-progress.dto';
import { UpdateUnitProgressDto } from '../presentation/dtos/update-unit-progress.dto';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

@Injectable()
export class UnitProgressService {
  constructor(private readonly unitProgressRepository: UnitProgressRepository) {}

  async findAll(page = 1, limit = 10): Promise<PaginationResult<UnitProgress>> {
    return this.unitProgressRepository.findAll(page, limit);
  }

  async findOne(unitId: string): Promise<UnitProgress> {
    const progress = await this.unitProgressRepository.findOne(unitId);
    if (!progress) {
      throw new NotFoundException(`UnitProgress with unit_id ${unitId} not found`);
    }
    return progress;
  }

  async create(dto: CreateUnitProgressDto): Promise<UnitProgress> {
    const newProgress = new UnitProgress({
      unit_id: dto.unit_id,
      completed: dto.completed ?? false,
      unlocked: dto.unlocked ?? false,
      completedAt: dto.completedAt ?? null,
    });
    return this.unitProgressRepository.create(newProgress);
  }

  async update(unitId: string, dto: UpdateUnitProgressDto): Promise<UnitProgress> {
    const existing = await this.findOne(unitId);
    const updated = Object.assign(existing, dto);
    return this.unitProgressRepository.update(unitId, updated);
  }

  async delete(unitId: string): Promise<void> {
    await this.unitProgressRepository.delete(unitId);
  }
}

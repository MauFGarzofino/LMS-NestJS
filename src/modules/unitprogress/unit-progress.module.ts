// src/module/unitprogress/unit-progress.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UnitProgress } from './domain/unit-progress.entity';
import {
  UnitProgressRepository as IUnitProgressRepository,
  UNIT_PROGRESS_REPOSITORY,
} from './domain/unit-progress.repository';
import { UnitProgressRepository } from './infrastructure/repositories/unit-progress.repository';

import { UnitProgressService } from './application/unit-progress.service';
import { UnitProgressController } from './presentation/controllers/unit-progress.controller';

@Module({
  imports: [TypeOrmModule.forFeature([UnitProgress])],
  controllers: [UnitProgressController],
  providers: [
    UnitProgressService,
    {
      provide: UNIT_PROGRESS_REPOSITORY, // Usa el token aquí
      useClass: UnitProgressRepository,
    },
  ],
  exports: [UnitProgressService],
})
export class UnitProgressModule {}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Unidad } from './domain/unidad.entity';
import { UnidadService } from './application/unidad.service';
import { UnidadController } from './presentation/controllers/unidad.controller';
import { UnidadRepository } from './infrastructure/repositories/unidad.repository';
import { UNIDADES_REPOSITORY } from './domain/unidad-repository';

@Module({
  imports: [TypeOrmModule.forFeature([Unidad])],
  controllers: [UnidadController],
  providers: [
    UnidadService,
    {
      provide: UNIDADES_REPOSITORY,
      useClass: UnidadRepository,
    },
  ],
  exports: [UnidadService, UNIDADES_REPOSITORY],
})
export class UnidadModule {}
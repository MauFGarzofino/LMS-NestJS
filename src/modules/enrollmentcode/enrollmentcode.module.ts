import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnrollmentCode } from './domain/enrollment-code.entity';
import { EnrollmentCodeGeneratorService } from './application/enrollment-code-generator.service';

@Module({
  imports: [TypeOrmModule.forFeature([EnrollmentCode])],
  providers: [EnrollmentCodeGeneratorService],
  exports: [EnrollmentCodeGeneratorService],
})
export class EnrollmentCodeModule {}

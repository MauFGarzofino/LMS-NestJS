import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courseP/domain/course.entity';
import { CourseRepository } from 'src/modules/courseP/domain/course.repository';
import { CreateCourseDto } from 'src/modules/courseP/presentation/dtos/create-course.dto';
//MAaurcio
//import { EnrollmentCodeGenerator } from '../../enrollment-code-generator.service';
import { COURSE_REPOSITORY } from 'src/modules/courseP/domain/course.repository';
//Mauricio
// import { ProgramRepository } from 'src/modules/program/domain/program.repository';
// import { PROGRAMS_REPOSITORY } from 'src/modules/program/domain/program-service.interface';
// import { ProgramType, StudyModality } from 'src/modules/program/domain/enums/program.enum';
import { generateSlug } from 'src/utils/middleware/generate-slug.middleware';
import { UserRepository } from 'src/modules/users/domain/user-repository';
import { USERS_REPOSITORY } from 'src/modules/users/domain/user-repository';
import {
  FILE_STORAGE_REPOSITORY,
  FileStorageRepositoryInterface,
} from 'src/modules/storage/domain/file-storage-repository.interface';
import { FileResource } from 'src/modules/storage/domain/file-resource.entity';
import { User } from 'src/modules/users/domain/user.entity';

@Injectable()
export class CreateCourseUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly courseRepo: CourseRepository,

    // @Inject(PROGRAMS_REPOSITORY)
    // private readonly programRepo: ProgramRepository,

    // private readonly codeGenerator: EnrollmentCodeGenerator,

    
    @Inject(USERS_REPOSITORY)
    private readonly userRepo: UserRepository,

    @Inject(FILE_STORAGE_REPOSITORY)
    private readonly fileStorageRepo: FileStorageRepositoryInterface,
  ) {}

  async execute(dto: CreateCourseDto, file?: Express.Multer.File): Promise<Course> {
    if (dto.name.length < 5) {
      throw new BadRequestException('El nombre del curso debe tener al menos 5 caracteres.');
    }

    let programId: string | undefined;

    // if (dto.programAcronym) {
    //   const program = await this.programRepo.findByAcronym(dto.programAcronym.toLowerCase());
    //   if (!program) {
    //     throw new NotFoundException('Programa no encontrado');
    //   }

    //   // Validaciones por tipo de programa
    //   if (program.programType === ProgramType.PREGRADO) {
    //     if (![StudyModality.SEMESTRAL, StudyModality.ANUAL].includes(program.studyModality)) {
    //       throw new BadRequestException('Programas de pregrado deben tener modalidad semestral o anual.');
    //     }
    //   }

    //   if (program.programType === ProgramType.POSGRADO) {
    //     if (program.studyModality !== StudyModality.MODULAR) {
    //       throw new BadRequestException('Programas de posgrado deben tener modalidad modular.');
    //     }
    //     if (!program.postgraduateLevel) {
    //       throw new BadRequestException('Debe especificarse el nivel del programa de posgrado.');
    //     }
    //   }

    //   programId = program.id;
    // }

    let validatedTeacherId: string | undefined = undefined;
    let teacher: User | null = null;

    if (dto.teacherId) {
      teacher = await this.userRepo.findOne(dto.teacherId);
      if (!teacher) {
        throw new NotFoundException('Docente no encontrado');
      }
      if (!teacher.roles.includes('teacher')) {
        throw new BadRequestException('El usuario no tiene rol de docente');
      }
      validatedTeacherId = teacher.id;
    }

    // crear slug
    const slug = generateSlug(dto.name);

    // Subir archivo si existe
    let headerImagePath: string | undefined;
    if (file) {
      const fileSaved = await this.fileStorageRepo.saveFile(
        new FileResource({
          filename: file.filename,
          originalName: file.originalname,
          mimeType: file.mimetype,
          sizeInBytes: file.size,
          sizeInMb: +(file.size / 1024 / 1024).toFixed(2),
          context: 'course-image',
        }),
      );
      headerImagePath = fileSaved.filename;
    }

    const enrollmentCode = dto.enrollmentCode?.trim() || this.codeGenerator.generate();

    const course = new Course({
      programId,
      teacherId: validatedTeacherId,
      name: dto.name,
      slug,
      description: dto.description ?? '',
      headerImage: headerImagePath ?? '',
      isActive: true,
      academicLevel: dto.academicLevel,
      academicPeriod: dto.academicPeriod,
      subjectCode: dto.subjectCode,
      group: dto.group,
      evaluationCriteria: dto.evaluationCriteria,
      enrollmentCodeId: enrollmentCode, // aquí deberías asignar el id del enrollmentCode (o crearlo antes en otro lugar)
      enrollmentCode, // código visible
    });

    return this.courseRepo.create(course, enrollmentCode);
  }
}

import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Course } from 'src/modules/courses/domain/entities/course.entity';
//Mauricio
// import { Program } from 'src/modules/courses/domain/entities/program.entity';
// import { ProgramType, StudyModality } from 'src/modules/courses/domain/enums/program.enum';
import {
  COURSE_REPOSITORY,
  CourseRepository,
} from 'src/modules/courseP/domain/course.repository';
//Mauricio
// import {
//   PROGRAMS_REPOSITORY,
//   ProgramRepositoryInterface,
// } from 'src/modules/courses/domain/interfaces/program-repository';
import { UpdateCourseDto } from 'src/modules/courses/presentation/dtos/course/update-course.dto';
import { FileResource } from 'src/modules/storage/domain/file-resource.entity';
import {
  FILE_STORAGE_REPOSITORY,
  FileStorageRepositoryInterface,
} from 'src/modules/storage/domain/file-storage-repository.interface';
import { UserRepository, USERS_REPOSITORY } from 'src/modules/users/domain/user-repository';
import { generateSlug } from 'src/utils/middleware/generate-slug.middleware';

@Injectable()
export class UpdateCourseUseCase {
  constructor(
    @Inject(COURSE_REPOSITORY)
    private readonly repo: CourseRepository,

    // @Inject(PROGRAMS_REPOSITORY)
    // private readonly programRepository: ProgramRepositoryInterface,

    @Inject(FILE_STORAGE_REPOSITORY)
    private readonly fileStorageRepo: FileStorageRepositoryInterface,

    @Inject(USERS_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {}

//   async execute(params: {
//     slug: string;
//     programAcronym: string;
//     dto: UpdateCourseDto;
//     file?: Express.Multer.File;
//   }): Promise<Course> {
//     const { slug, programAcronym, dto, file } = params;

//     //const currentProgram = await this.programRepository.findByAcronym(programAcronym.trim().toLowerCase());
//     // if (!currentProgram) {
//     //   throw new NotFoundException(`Programa '${programAcronym}' no encontrado`);
//     // }

//     const existingCourse = await this.repo.findBySlugAndProgramId(slug, currentProgram.id);
//     if (!existingCourse) {
//       throw new NotFoundException('Curso no encontrado con el slug y acrónimo proporcionados');
//     }

    // const changes: Partial<Course> = {};
    // let newProgram: Program | null = null;

    // Validar cambio de programa
//     if (dto.programAcronym && dto.programAcronym !== programAcronym) {
//       newProgram = await this.programRepository.findByAcronym(dto.programAcronym.trim().toLowerCase());
//       if (!newProgram) throw new NotFoundException('Programa destino no encontrado');

//       if (
//         newProgram.programType === ProgramType.PREGRADO &&
//         ![StudyModality.SEMESTRAL, StudyModality.ANUAL].includes(newProgram.studyModality)
//       ) {
//         throw new BadRequestException('Programas de pregrado deben tener modalidad semestral o anual.');
//       }

//       if (newProgram.programType === ProgramType.POSGRADO) {
//         if (newProgram.studyModality !== StudyModality.MODULAR) {
//           throw new BadRequestException('Programas de posgrado deben tener modalidad modular.');
//         }
//         if (!newProgram.postgraduateLevel) {
//           throw new BadRequestException('Nivel de posgrado no especificado.');
//         }
//       }

//       changes.programId = newProgram.id;
//     }

//     // Actualizar nombre y slug
//     if (dto.name) {
//       changes.name = dto.name;
//       changes.slug = generateSlug(dto.name);
//     }

//     if (dto.description !== undefined) changes.description = dto.description;
//     if (dto.academicLevel !== undefined) changes.academicLevel = dto.academicLevel;
//     if (dto.academicPeriod !== undefined) changes.academicPeriod = dto.academicPeriod;
//     if (dto.evaluationCriteria !== undefined) changes.evaluationCriteria = dto.evaluationCriteria;
//     if (dto.subjectCode !== undefined) changes.subjectCode = dto.subjectCode;
//     if (dto.group !== undefined) changes.group = dto.group;
//     if (dto.enrollmentCode !== undefined) changes.enrollmentCode = dto.enrollmentCode;

//     // Validar y asignar nuevo docente
//     if (dto.teacherId !== undefined) {
//       if (dto.teacherId === '') {
//         changes.teacherId = undefined;
//         changes.teacherName = undefined;
//       } else {
//         const teacher = await this.userRepository.findOne(dto.teacherId);
//         if (!teacher) throw new NotFoundException('Docente no encontrado');
//         if (!teacher.roles.includes('teacher')) {
//           throw new BadRequestException('El usuario no tiene rol de docente');
//         }
//         changes.teacherId = teacher.id;
//         changes.teacherName = `${teacher.firstName} ${teacher.lastName}`;
//       }
//     }

//     // Imagen de cabecera
//     if (file) {
//       const savedFile = await this.fileStorageRepo.saveFile(
//         new FileResource({
//           filename: file.filename,
//           originalName: file.originalname,
//           mimeType: file.mimetype,
//           sizeInBytes: file.size,
//           sizeInMb: +(file.size / 1024 / 1024).toFixed(2),
//           context: 'course-image',
//         }),
//       );
//       changes.headerImage = savedFile.filename;
//     }

//     return this.repo.save({
//       ...existingCourse,
//       ...changes,
//     });
//   }
}

import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { COURSE_REPOSITORY, CourseRepository } from 'src/modules/courseP/domain/course.repository';
//import { PROGRAMS_REPOSITORY, ProgramRepositoryInterface } from 'src/modules/program/domain/program.repository';
import { FILE_STORAGE_REPOSITORY, FileStorageRepositoryInterface } from 'src/modules/storage/domain/file-storage-repository.interface';
import { FileResource } from 'src/modules/storage/domain/file-resource.entity';

@Injectable()
export class GetResourcesByCourseUseCase {
  constructor(
    @Inject(FILE_STORAGE_REPOSITORY)
    private readonly repo: FileStorageRepositoryInterface,

    @Inject(COURSE_REPOSITORY)
    private readonly courseRepo: CourseRepository,

    // @Inject(PROGRAMS_REPOSITORY)
    // private readonly programRepo: ProgramRepositoryInterface,
  ) {}

  async execute(params: { slug: string; programAcronym: string }): Promise<FileResource[]> {
    const { slug, programAcronym } = params;
    // const program = await this.programRepo.findByAcronym(programAcronym);
    // if (!program) throw new NotFoundException(`Programa '${programAcronym}' no encontrado`);

    // const course = await this.courseRepo.findBySlugAndProgramId(slug, program.id);
    // if (!course) throw new NotFoundException(`Curso '${slug}' no encontrado en el programa`);

    const resources = await this.repo.findResourcesByCourse(/*course.id*/);
    if (!resources.length) throw new NotFoundException(`El curso '${/*course.name*/}' no tiene recursos`);

    return resources;
  }
}
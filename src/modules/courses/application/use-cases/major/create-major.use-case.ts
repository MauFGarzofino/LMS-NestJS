import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { Major } from "src/modules/courses/domain/entities/major.entity";
import { MAJORS_REPOSITORY, MajorServiceInterface } from "src/modules/courses/domain/interfaces/major-repository";
import { CreateMajorDto } from "src/modules/courses/presentation/dtos/major/createMajor.dto";

@Injectable()
export class CreateMajorUseCase {
    constructor(
        @Inject(MAJORS_REPOSITORY)
        private readonly repo: MajorServiceInterface
    ) { }

    async execute(dto: CreateMajorDto): Promise<Major> {
        if (dto.name.length < 3) {
            throw new BadRequestException('El nombre de la facultad debe tener al menos 3 caracteres.');
        }

        const major = new Major({
            name: dto.name,
            facultyName: dto.facultyName,
            code: dto.code,
            description: dto.description,
            image: dto.image,
        });

        return this.repo.create(major);
    }
}
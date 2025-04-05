import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { MAJORS_REPOSITORY, MajorServiceInterface } from "../../../domain/interfaces/major-repository";
import { Major } from "src/modules/courses/domain/entities/major.entity";
import { UpdateMajorDto } from "src/modules/courses/presentation/dtos/major/updateMajor.dto";

@Injectable()
export class UpdateMajorUseCase {
    constructor(
        @Inject(MAJORS_REPOSITORY)
        private readonly repo: MajorServiceInterface,
    ) { }

    async execute(id: string, dto: UpdateMajorDto): Promise<Major> {
        const changes: Partial<Major> = {
            name: dto.name,
            description: dto.description,
            facultyName: dto.facultyName,
            code: dto.code,
            image: dto.image,
        };

        return this.repo.update(id, changes);
    }
}
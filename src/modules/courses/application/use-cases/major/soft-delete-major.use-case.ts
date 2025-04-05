import { Inject, Injectable } from "@nestjs/common";
import { MAJORS_REPOSITORY, MajorServiceInterface } from "../../../domain/interfaces/major-repository";
import { Major } from "src/modules/courses/domain/entities/major.entity";

@Injectable()
export class SoftDeleteMajorUseCase {
    constructor(
        @Inject(MAJORS_REPOSITORY)
        private readonly repo: MajorServiceInterface,
    ) { }

    async execute(id: string): Promise<Major> {
        return this.repo.softDelete(id);
    }
}
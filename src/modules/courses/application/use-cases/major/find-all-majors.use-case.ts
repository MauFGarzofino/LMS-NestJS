import { Inject, Injectable } from "@nestjs/common";
import { MAJORS_REPOSITORY, MajorServiceInterface } from "../../../domain/interfaces/major-repository";
import { Major } from "src/modules/courses/domain/entities/major.entity";

@Injectable()
export class FindAllMajorsUseCase {
    constructor(
        @Inject(MAJORS_REPOSITORY)
        private readonly repo: MajorServiceInterface,
    ) { }

    async execute(params: { page: number; limit: number }): Promise<{
        results: Major[];
        totalCount: number;
    }> {
        return this.repo.findAll(params);
    }
}
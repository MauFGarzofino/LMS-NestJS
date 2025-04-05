import { Inject, Injectable } from "@nestjs/common";
import { MAJORS_REPOSITORY, MajorServiceInterface } from "../../../domain/interfaces/major-repository";

@Injectable()
export class ExistsByCodeUseCase {
    constructor(
        @Inject(MAJORS_REPOSITORY)
        private readonly repo: MajorServiceInterface,
    ) { }

    async execute(code: string): Promise<boolean> {
        return this.repo.existsByCode(code);
    }
}
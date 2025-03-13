import { Inject, Injectable } from "@nestjs/common";
import { FACULTIES_REPOSITORY, FacultyRepository } from "../../domain/interfaces/faculty-repository";
import { Faculty } from "../../domain/entities/faculty.entity";
import { CreateFacultyDto } from "../../presentation/dtos/faculty/CreateFaculty.dto";
import { InfinityPaginationResponseDto } from "src/utils/dtos/infinity-pagination-response.dto";
import { infinityPagination } from "src/utils/infinity-pagination";

@Injectable()
export class FacultyService {
    constructor(
        @Inject(FACULTIES_REPOSITORY)
        private readonly facultyRepository: FacultyRepository
    ) { }

    async findAll(page: number, limit: number): Promise<InfinityPaginationResponseDto<Faculty>> {
        const data = await this.facultyRepository.findAll(page, limit);
        return infinityPagination(data, { page, limit });
    }

    async findOne(id: string): Promise<Faculty> {
        return await this.facultyRepository.findOne(id);
    }

    async createFaculty(createFacultyDto: CreateFacultyDto): Promise<Faculty> {
        return await this.facultyRepository.createFaculty(createFacultyDto);
    }

    async updateFaculty(id: string, updateFacultyDto: CreateFacultyDto): Promise<Faculty> {
        return await this.facultyRepository.updateFaculty(id, updateFacultyDto);
    }

    async deleteFaculty(id: string): Promise<Faculty> {
        return await this.facultyRepository.deleteFaculty(id);
    }
}
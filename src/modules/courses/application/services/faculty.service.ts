import { Inject, Injectable } from "@nestjs/common";
import { FACULTIES_REPOSITORY, FacultyRepository } from "../../domain/interfaces/faculty-repository";
import { Faculty } from "../../domain/entities/faculty.entity";
import { CreateFacultyDto } from "../../presentation/dtos/faculty/CreateFaculty.dto";
import { InfinityPaginationResponseDto } from "src/utils/dtos/infinity-pagination-response.dto";
import { infinityPagination } from "src/utils/infinity-pagination";
import { CreateMajorDto } from "../../presentation/dtos/major/CreateMajor.dto";
import { UpdateMajorDto } from "../../presentation/dtos/major/UpdateMajor.dto";

@Injectable()
export class FacultyService {
    constructor(
        @Inject(FACULTIES_REPOSITORY)
        private readonly facultyRepository: FacultyRepository
    ) { }

    async findAll(page: number, limit: number, isSimple: boolean): Promise<InfinityPaginationResponseDto<Faculty>> {
        const data = await this.facultyRepository.findAll(page, limit, isSimple);
        return infinityPagination(data, { page, limit });
    }    

    async findOne(id: string): Promise<Faculty> {
        return await this.facultyRepository.findOne(id);
    }

    async createFaculty(createFacultyDto: CreateFacultyDto): Promise<Faculty> {
        return await this.facultyRepository.createFaculty(createFacultyDto);
    }

    async updateFaculty(id: string, updateFacultyDto: UpdateMajorDto): Promise<Faculty> {
        return await this.facultyRepository.updateFaculty(id, updateFacultyDto);
    }

    async deleteFaculty(id: string): Promise<Faculty> {
        return await this.facultyRepository.deleteFaculty(id);
    }

    // ✅ Nuevo método para agregar un Major embebido dentro de Faculty
    async addMajorToFaculty(facultyId: string, createMajorDto: CreateMajorDto): Promise<Faculty> {
        return await this.facultyRepository.createMajor(facultyId, createMajorDto);
    }

    // ✅ Nuevo método para actualizar un Major dentro de Faculty
    async updateMajorInFaculty(facultyId: string, majorId: string, updateMajorDto: UpdateMajorDto): Promise<Faculty> {
        return await this.facultyRepository.updateMajor(facultyId, majorId, updateMajorDto);
    }

    // ✅ Nuevo método para eliminar un Major de Faculty
    async removeMajorFromFaculty(facultyId: string, majorId: string): Promise<Faculty> {
        return await this.facultyRepository.deleteMajor(facultyId, majorId);
    }
}

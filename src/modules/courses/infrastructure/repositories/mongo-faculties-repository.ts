import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { FacultyModel } from "../schemas/faculty.schema";
import { FacultyRepository } from "../../domain/interfaces/faculty-repository";
import { Faculty } from "../../domain/entities/faculty.entity";
import { mapToFaculty } from "../mappers/faculty.mapper";
import { CreateFacultyDto } from "../../presentation/dtos/faculty/CreateFaculty.dto";
import { UpdateFacultyDto } from "../../presentation/dtos/faculty/UpdateFaculty.dto";
import { CreateMajorDto } from "../../presentation/dtos/major/CreateMajor.dto";

@Injectable()
export class MongoFacultiesRepository implements FacultyRepository {
    constructor(
        @InjectModel(Faculty.name)
        private readonly facultyModel: FacultyModel
    ) { }

    async findAll(page: number, limit: number): Promise<Faculty[]> {
        const skip = (page - 1) * limit;
        const faculties = await this.facultyModel
            .find({ isActive: true })
            .skip(skip)
            .limit(limit)
            .lean();
        return faculties.map(mapToFaculty);
    }

    async findOne(id: string): Promise<Faculty> {
        const faculty = await this.facultyModel.findById(id).lean();

        if (!faculty) {
            throw new NotFoundException(`Faculty with id ${id} not found`);
        }

        return mapToFaculty(faculty);
    }

    async createFaculty(createFacultyDto: CreateFacultyDto): Promise<Faculty> {
        const facultyData = {
            ...createFacultyDto,
            majors: createFacultyDto.majors || [],
        };

        const facultyCreated = await new this.facultyModel(facultyData).save();
        return mapToFaculty(facultyCreated);
    }

    async updateFaculty(id: string, updateFacultyDto: Partial<UpdateFacultyDto>): Promise<Faculty> {
        const updatedFaculty = await this.facultyModel.findByIdAndUpdate(
            id,
            updateFacultyDto,
            { new: true, runValidators: true }
        ).lean();

        if (!updatedFaculty) {
            throw new NotFoundException(`Faculty with id ${id} not found`);
        }

        return mapToFaculty(updatedFaculty);
    }

    async deleteFaculty(id: string): Promise<Faculty> {
        const deletedFaculty = await this.facultyModel
            .findByIdAndUpdate(id, { isActive: false }, { new: true })
            .lean();

        if (!deletedFaculty) {
            throw new NotFoundException(`Faculty with id ${id} not found`);
        }

        return mapToFaculty(deletedFaculty);
    }

    // ✅ Nuevo método para agregar un Major embebido en Faculty
    async createMajor(facultyId: string, createMajorDto: CreateMajorDto): Promise<Faculty> {
        const updatedFaculty = await this.facultyModel.findByIdAndUpdate(
            facultyId,
            { $push: { majors: createMajorDto } },
            { new: true, runValidators: true }
        ).lean();

        if (!updatedFaculty) {
            throw new NotFoundException(`Faculty with id ${facultyId} not found`);
        }

        return mapToFaculty(updatedFaculty);
    }

    // ✅ Nuevo método para actualizar un Major embebido
    async updateMajor(facultyId: string, majorId: string, updateMajorDto: CreateMajorDto): Promise<Faculty> {
        const updatedFaculty = await this.facultyModel.findOneAndUpdate(
            { _id: facultyId, "majors._id": majorId },
            { $set: { "majors.$": updateMajorDto } },
            { new: true, runValidators: true }
        ).lean();

        if (!updatedFaculty) {
            throw new NotFoundException(`Faculty or Major not found`);
        }

        return mapToFaculty(updatedFaculty);
    }

    // ✅ Nuevo método para eliminar un Major embebido
    async deleteMajor(facultyId: string, majorId: string): Promise<Faculty> {
        const updatedFaculty = await this.facultyModel.findByIdAndUpdate(
            facultyId,
            { $pull: { majors: { _id: majorId } } },
            { new: true, runValidators: true }
        ).lean();

        if (!updatedFaculty) {
            throw new NotFoundException(`Faculty or Major not found`);
        }

        return mapToFaculty(updatedFaculty);
    }
}

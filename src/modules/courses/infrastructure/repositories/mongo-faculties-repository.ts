import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { FacultyModel } from "../schemas/faculty.schema";
import { FacultyRepository } from "../../domain/interfaces/faculty-repository";
import { Faculty } from "../../domain/entities/faculty.entity";
import { mapToFaculty, mapToFacultySimple } from "../mappers/faculty.mapper";
import { CreateFacultyDto } from "../../presentation/dtos/faculty/CreateFaculty.dto";
import { UpdateFacultyDto } from "../../presentation/dtos/faculty/UpdateFaculty.dto";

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
        return faculties.map(mapToFacultySimple);
    }

    async findOne(id: string): Promise<Faculty> {
        const faculty = await this.facultyModel
            .findById(id)
            .populate({
                path: "majors",
                model: "Major",  // Especificamos el modelo que queremos popular
                select: "name description image"  // Traemos solo los campos que necesitamos
            })
            .lean();

        if (!faculty) {
            throw new NotFoundException(`Faculty with id ${id} not found`);
        }

        console.log("DEBUG - Faculty Majors after populate:", faculty.majors);

        return mapToFaculty(faculty);
    }

    async createFaculty(createFacultyDto: Partial<CreateFacultyDto>): Promise<Faculty> {
        const facultyData = {
            ...createFacultyDto,
            majors: []  // Inicializamos el array de majors
        };

        const facultyCreated = await new this.facultyModel(facultyData).save();
        return mapToFaculty(facultyCreated);
    }

    async updateFaculty(id: string, facultyUserDto: Partial<UpdateFacultyDto>): Promise<Faculty> {
        const updatedFaculty = await this.facultyModel.findByIdAndUpdate(
            id,
            facultyUserDto,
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
}
import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { FacultyModel } from "../schemas/faculty.schema";
import { FacultyRepository } from "../../domain/interfaces/faculty-repository";
import { Faculty } from "../../domain/entities/faculty.entity";
import { mapToFaculty, mapToFacultySimple } from "../mappers/faculty.mapper";
import { CreateFacultyDto } from "../../presentation/dtos/faculty/CreateFaculty.dto";
import { UpdateFacultyDto } from "../../presentation/dtos/faculty/UpdateFaculty.dto";
import { CreateMajorDto } from "../../presentation/dtos/major/CreateMajor.dto";
import { UpdateMajorDto } from "../../presentation/dtos/major/UpdateMajor.dto";
import { Types } from "mongoose";

@Injectable()
export class MongoFacultiesRepository implements FacultyRepository {
    constructor(
        @InjectModel(Faculty.name)
        private readonly facultyModel: FacultyModel
    ) { }

    async findAll(page: number, limit: number, isSimple: boolean): Promise<Faculty[]> {
        const skip = (page - 1) * limit;
        const projection = isSimple ? { majors: 0 } : {}; // Si isSimple, no cargamos majors

        const faculties = await this.facultyModel
            .find({ isActive: true }, projection) // Aplicamos la proyección
            .skip(skip)
            .limit(limit)
            .lean();

        return faculties.map(isSimple ? mapToFacultySimple : mapToFaculty);
    }

    async findOne(id: string): Promise<Faculty> {
        const faculty = await this.facultyModel.findOne({ _id: new Types.ObjectId(id) }).lean();

        if (!faculty) {
            throw new NotFoundException(`Faculty not found`);
        }

        // Filtramos para mostrar solo las carreras activas
        faculty.majors = faculty.majors.filter(major => major.isActive);

        return mapToFaculty(faculty);
    }

    async createFaculty(createFacultyDto: CreateFacultyDto): Promise<Faculty> {
        const facultyData = {
            ...createFacultyDto,
            majors: [],
        };

        const facultyCreated = await new this.facultyModel(facultyData).save();
        return mapToFaculty(facultyCreated);
    }

    async updateFaculty(id: string, updateFacultyDto: UpdateFacultyDto): Promise<Faculty> {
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

    async createMajor(facultyId: string, createMajorDto: CreateMajorDto): Promise<Faculty> {
        const newMajor = {
            ...createMajorDto,
            _id: new Types.ObjectId(),  // porque mongo genera _id automáticamente solo para documentos principales, pero Majors es un subdocumento embebido.
        };

        // uso de push en lugar de .save() para una consulta más eficiente ya que se ejecuta
        // directamente en la base de datos sin necesidad de traer el documento a la memoria.
        const updatedFaculty = await this.facultyModel.findByIdAndUpdate(
            facultyId,
            { $push: { majors: newMajor } }, // insertamos la carrera en el array
            { new: true, runValidators: true }
            // new true devuelve el documento actualizado
            // runValidators true ejecuta las validaciones del esquema antes de guardar el documento
        ).lean();

        if (!updatedFaculty) {
            throw new NotFoundException(`Faculty with id ${facultyId} not found`);
        }

        return mapToFaculty(updatedFaculty);
    }

    async updateMajor(facultyId: string, majorId: string, updateMajorDto: UpdateMajorDto): Promise<Faculty> {
        const updatedFaculty = await this.facultyModel.findOneAndUpdate(
            {
                _id: new Types.ObjectId(facultyId),
                "majors._id": new Types.ObjectId(majorId)
            },
            {
                $set: {
                    "majors.$": {
                        ...updateMajorDto,
                        _id: new Types.ObjectId(majorId) 
                    }
                }
            },
            { new: true, runValidators: true }
        ).lean();

        if (!updatedFaculty) {
            throw new NotFoundException(`Faculty or Major not found`);
        }

        return mapToFaculty(updatedFaculty);
    }

    async deleteMajor(facultyId: string, majorId: string): Promise<Faculty> {
        const faculty = await this.facultyModel.findOneAndUpdate(
            { _id: new Types.ObjectId(facultyId), "majors._id": new Types.ObjectId(majorId) },
            { $set: { "majors.$.isActive": false } },
            { new: true, runValidators: true }
        ).lean();

        if (!faculty) {
            throw new NotFoundException(`Faculty or Major not found`);
        }

        return mapToFaculty(faculty);
    }
}

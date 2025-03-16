// import { Injectable } from "@nestjs/common";
// import { Major } from "../../domain/entities/major.entity";
// import { MajorModel } from "../schemas/major.schema";
// import { mapToMajor } from "../mappers/major.mapper";
// import { MajorRepository } from "../../domain/interfaces/major-repository";
// import { InjectModel } from "@nestjs/mongoose";
// import { Faculty } from "../../domain/entities/faculty.entity";
// import { FacultyModel } from "../schemas/faculty.schema";
// import { CreateMajorDto } from "../../presentation/dtos/major/CreateMajor.dto";
// import { UpdateMajorDto } from "../../presentation/dtos/major/UpdateMajor.dto";

// @Injectable()
// export class MongoMajorsRepository implements MajorRepository {
//     constructor(
//         @InjectModel(Major.name)
//         private readonly majorModel: MajorModel,
//         @InjectModel(Faculty.name) 
//         private readonly facultyModel: FacultyModel
//     ) { }

//     async findAll(): Promise<Major[]> {
//         const majors = await this.majorModel.find().lean();
//         return majors.map(mapToMajor);
//     }

//     async findOne(id: string): Promise<Major> {
//         const major = await this.majorModel.findById(id).lean();

//         if (!major) {
//             throw new Error("Major not found");
//         }

//         return mapToMajor(major);
//     }

//     async createMajor(createMajorDto: CreateMajorDto): Promise<Major> {
//         const majorCreated = await new this.majorModel(createMajorDto).save();

//         await this.facultyModel.findByIdAndUpdate(
//             createMajorDto.facultyId,
//             { $push: { majors: majorCreated._id } },
//             { new: true }
//         );

//         return mapToMajor(majorCreated);
//     }

//     async updateMajor(id: string, updateMajorDto: UpdateMajorDto): Promise<Major> {
//         const updatedFaculty = await this.majorModel.findByIdAndUpdate(
//             id,
//             updateMajorDto,
//             { new: true, runValidators: true }
//         ).lean();

//         if (!updatedFaculty) {
//             throw new Error("Major not found");
//         }

//         return mapToMajor(updatedFaculty);
//     }

//     async deleteMajor(id: string): Promise<Major> {
//         throw new Error("Method not implemented.");
//     }
// }
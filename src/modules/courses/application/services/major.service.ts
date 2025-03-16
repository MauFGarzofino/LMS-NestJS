// import { Inject, Injectable } from "@nestjs/common";
// import { Major } from "../../domain/entities/major.entity";
// import { CreateMajorDto } from "../../presentation/dtos/major/CreateMajor.dto";
// import { UpdateMajorDto } from "../../presentation/dtos/major/UpdateMajor.dto";
// import { MajorRepository, MAJORS_REPOSITORY } from "../../domain/interfaces/major-repository";

// @Injectable()
// export class MajorService {
//     constructor(
//         @Inject(MAJORS_REPOSITORY)
//         private readonly majorRepository: MajorRepository
//     ) { }

//     async findAll(): Promise<Major[]> {
//         return await this.majorRepository.findAll();
//     }

//     async findOne(id: string): Promise<Major> {
//         return await this.majorRepository.findOne(id);
//     }

//     async createMajor(createMajorDto: CreateMajorDto): Promise<Major> {
//         return await this.majorRepository.createMajor(createMajorDto);
//     }

//     async updateMajor(id: string, updateMajorDto: UpdateMajorDto): Promise<Major> {
//         return await this.majorRepository.updateMajor(id, updateMajorDto);
//     }

//     async deleteMajor(id: string): Promise<Major> {
//         return await this.majorRepository.deleteMajor(id);
//     }
// }
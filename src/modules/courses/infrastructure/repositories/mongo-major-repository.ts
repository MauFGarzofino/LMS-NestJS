import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Types } from "mongoose";
import { Major } from "../../domain/entities/major.entity";
import { MajorServiceInterface } from "../../domain/interfaces/major-repository";
import { MajorModel } from "../schemas/major.schema";
import { mapToDomainMajor } from "../mappers/major.mapper";
import { filterDefinedFields } from "src/utils/filter-defined-fileds";

interface PaginationResult<T> {
    results: T[];
    totalCount: number;
  }
  

@Injectable()
export class MongoMajorRepository implements MajorServiceInterface {
    constructor(
        @InjectModel(Major.name)
        private readonly majorModel: MajorModel
    ) { }

    async findAll({ page, limit }: { page: number; limit: number }): Promise<PaginationResult<Major>> {
        const query = { isActive: true };
      
        const [results, totalCount] = await Promise.all([
          this.majorModel.find(query)
            .skip((page - 1) * limit)
            .limit(limit)
            .lean()
            .then((docs) => docs.map(mapToDomainMajor)),
          
          this.majorModel.countDocuments(query),
        ]);
      
        return { results, totalCount };
      }      

    async findById(id: string): Promise<Major> {
        // const major = await this.majorModel.findById(id).lean();
        const major = await this.majorModel.findOne({
            _id: new Types.ObjectId(id),
            isActive: true
        }).lean();

        if (!major) throw new NotFoundException("Major not found");

        //if (!major.isActive) throw new NotFoundException("Major is inactive");

        return mapToDomainMajor(major);
    }

    async create(major: Major): Promise<Major> {
        const majorData = {
            name: major.name,
            code: major.code,
            facultyName: major.facultyName,
            description: major.description,
            image: major.image,
            isActive: major.isActive,
            configuration: major.configuration,
        };

        const majorCreated = await new this.majorModel(majorData).save();
        return mapToDomainMajor(majorCreated)
    }

    async update(id: string, changes: Partial<Major>): Promise<Major> {
        const updateData = filterDefinedFields<Major>({
            name: changes.name,
            code: changes.code,
            facultyName: changes.facultyName,
            description: changes.description,
            image: changes.image,
            isActive: changes.isActive,
            configuration: changes.configuration,
        });

        console.log(updateData)

        const updated = await this.majorModel.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        ).lean();

        if (!updated) throw new NotFoundException("Major not found");

        return mapToDomainMajor(updated);
    }

    async softDelete(id: string): Promise<Major> {
        const updated = await this.majorModel.findByIdAndUpdate(
            id,
            { isActive: false },
            { new: true }
        ).lean();

        if (!updated) throw new NotFoundException("Major not found");

        return mapToDomainMajor(updated)
    }

    async existsByCode(code: string): Promise<boolean> {
        const found = await this.majorModel.findOne({ code }).lean();
        return !!found;
    }
}

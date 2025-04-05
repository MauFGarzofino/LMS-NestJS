import { Body, Controller, Delete, Get, HttpStatus, Param, Patch, Post } from "@nestjs/common";
import { ApiResponse } from "src/utils/dtos/api-response.dto";
import { GetMajorDto } from "../dtos/major/getMajor.dto";
import { CreateMajorDto } from "../dtos/major/createMajor.dto";
import { UpdateMajorDto } from "../dtos/major/updateMajor.dto";
import { Major } from "../../domain/entities/major.entity";
import { mapToGetMajorDto } from "../mappers/major.mapper";
import { CreateMajorUseCase } from "../../application/use-cases/major/create-major.use-case";
import { FindMajorByIdUseCase } from "../../application/use-cases/major/find-major-by-id.use-case";
import { FindAllMajorsUseCase } from "../../application/use-cases/major/find-all-majors.use-case";
import { UpdateMajorUseCase } from "../../application/use-cases/major/update-major.use-case";
import { SoftDeleteMajorUseCase } from "../../application/use-cases/major/soft-delete-major.use-case";
import { ExistsByCodeUseCase } from "../../application/use-cases/major/exists-by-code.use-case";

@Controller('majors')
export class MajorController {
    constructor(
        private readonly createMajorUseCase: CreateMajorUseCase,
        private readonly findAllMajorsUseCase: FindAllMajorsUseCase,
        private readonly findByIdUseCase: FindMajorByIdUseCase,
        private readonly updateMajorUseCase: UpdateMajorUseCase,
        private readonly softDeleteMajorUseCase: SoftDeleteMajorUseCase,
        private readonly existsByCodeUseCase: ExistsByCodeUseCase,
    ) { }

    @Get()
    async findAll(): Promise<ApiResponse<Major[]>> {
        const majors = await this.findAllMajorsUseCase.execute();

        return new ApiResponse(
            majors,
            "Majors fetched successfully",
            HttpStatus.OK
        );
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<ApiResponse<GetMajorDto>> {
        const user = await this.findByIdUseCase.execute(id);
        return new ApiResponse(mapToGetMajorDto(user), "User found");
    }

    @Post()
    async create(@Body() dto: CreateMajorDto): Promise<ApiResponse<GetMajorDto>> {
        // const major = await this.majorService.create(dto);
        const major = await this.createMajorUseCase.execute(dto);
        const responseDto = mapToGetMajorDto(major);
        return new ApiResponse(responseDto, "Major created");
    }

    @Patch(":id")
    async update(
        @Param("id") id: string,
        @Body() dto: UpdateMajorDto
    ): Promise<ApiResponse<GetMajorDto>> {
        const major = await this.updateMajorUseCase.execute(id, dto);
        return new ApiResponse(major, "Major updated");
    }

    @Delete(":id")
    async delete(@Param("id") id: string): Promise<ApiResponse<GetMajorDto>> {
        const major = await this.softDeleteMajorUseCase.execute(id);
        return new ApiResponse((major), "Major deleted");
    }

    @Get("code/:id")
    async getCode(@Param("id") id: string): Promise<ApiResponse<boolean>> {
        const major = await this.existsByCodeUseCase.execute(id);
        return new ApiResponse(major, "Major code fetched successfully");
    }
}
import { Body, Controller, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
import { FacultyService } from "../../application/services/faculty.service";
import { ApiResponse } from "src/utils/dtos/api-response.dto";
import { Faculty } from "../../domain/entities/faculty.entity";
import { CreateFacultyDto } from "../dtos/faculty/CreateFaculty.dto";
import { InfinityPaginationResponseDto } from "src/utils/dtos/infinity-pagination-response.dto";

@Controller('faculties')
export class FacultyController {
    constructor(private facultyService: FacultyService) { }

    @Get()
    async findAll(
        @Query("page", new ParseIntPipe()) page: number = 1,
        @Query("limit", new ParseIntPipe()) limit: number = 10
    ): Promise<ApiResponse<InfinityPaginationResponseDto<Faculty>>> {
        const paginationResult = await this.facultyService.findAll(page, limit);
        return new ApiResponse<InfinityPaginationResponseDto<Faculty>>(
            paginationResult,
            "Faculties fetched successfully",
            HttpStatus.OK
        );
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<ApiResponse<Faculty>> {
        const faculty = await this.facultyService.findOne(id);
        return new ApiResponse(
            faculty,
            "Faculty fetched successfully",
            HttpStatus.OK
        );
    }

    @Post()
    async createFaculty(@Body() createFacultyDto: CreateFacultyDto): Promise<ApiResponse<Faculty>> {
        const faculty = await this.facultyService.createFaculty(createFacultyDto);
        return new ApiResponse(
            faculty,
            "Faculty created successfully",
            HttpStatus.CREATED
        );
    }

    @Patch(':id')
    async updateFaculty(@Param('id') id: string, @Body() updateFacultyDto: CreateFacultyDto): Promise<ApiResponse<Faculty>> {
        const faculty = await this.facultyService.updateFaculty(id, updateFacultyDto);
        return new ApiResponse(
            faculty,
            "Faculty updated successfully",
            HttpStatus.OK
        );
    }

    @Delete(':id')
    async deleteFaculty(@Param('id') id: string): Promise<ApiResponse<Faculty>> {
        const faculty = await this.facultyService.deleteFaculty(id);
        return new ApiResponse(
            faculty,
            "Faculty deleted successfully",
            HttpStatus.OK
        );
    }
}
// import { Body, Controller, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
// import { FacultyService } from "../../application/faculty.service";
// import { ApiResponse } from "src/utils/dtos/api-response.dto";
// import { Faculty } from "../../domain/entities/faculty.entity";
// import { CreateFacultyDto } from "../dtos/faculty/CreateFaculty.dto";
// import { InfinityPaginationResponseDto } from "src/utils/dtos/infinity-pagination-response.dto";
// import { CreateMajorDto } from "../dtos/major/createMajor.dto";
// import { UpdateMajorDto } from "../dtos/major/updateMajor.dto";

// @Controller('faculties')
// export class FacultyController {
//     constructor(private facultyService: FacultyService) { }

//     @Get()
//     async findAll(
//         @Query("page", new ParseIntPipe()) page: number = 1,
//         @Query("limit", new ParseIntPipe()) limit: number = 10,
//         @Query("simple") simple?: string
//     ): Promise<ApiResponse<InfinityPaginationResponseDto<Faculty>>> {
//         const isSimple = simple === "true"; // Convertimos string a booleano
//         const paginationResult = await this.facultyService.findAll(page, limit, isSimple);

//         return new ApiResponse<InfinityPaginationResponseDto<Faculty>>(
//             paginationResult,
//             "Faculties fetched successfully",
//             HttpStatus.OK
//         );
//     }

//     @Get(':id')
//     async findOne(@Param('id') id: string): Promise<ApiResponse<Faculty>> {
//         const faculty = await this.facultyService.findOne(id);
//         return new ApiResponse(
//             faculty,
//             "Faculty fetched successfully",
//             HttpStatus.OK
//         );
//     }

//     @Post()
//     async createFaculty(@Body() createFacultyDto: CreateFacultyDto): Promise<ApiResponse<Faculty>> {
//         const faculty = await this.facultyService.createFaculty(createFacultyDto);
//         return new ApiResponse(
//             faculty,
//             "Faculty created successfully",
//             HttpStatus.CREATED
//         );
//     }

//     @Patch(':id')
//     async updateFaculty(@Param('id') id: string, @Body() updateFacultyDto: CreateFacultyDto): Promise<ApiResponse<Faculty>> {
//         const faculty = await this.facultyService.updateFaculty(id, updateFacultyDto);
//         return new ApiResponse(
//             faculty,
//             "Faculty updated successfully",
//             HttpStatus.OK
//         );
//     }

//     @Delete(':id')
//     async deleteFaculty(@Param('id') id: string): Promise<ApiResponse<Faculty>> {
//         const faculty = await this.facultyService.deleteFaculty(id);
//         return new ApiResponse(
//             faculty,
//             "Faculty deleted successfully",
//             HttpStatus.OK
//         );
//     }

//     @Post(':facultyId/majors')
//     async addMajor(
//         @Param('facultyId') facultyId: string,
//         @Body() createMajorDto: CreateMajorDto
//     ): Promise<ApiResponse<Faculty>> {
//         const updatedFaculty = await this.facultyService.addMajorToFaculty(facultyId, createMajorDto);
//         return new ApiResponse(
//             updatedFaculty,
//             "Major added successfully",
//             HttpStatus.OK
//         );
//     }

//     @Patch(':facultyId/majors/:majorId')
//     async updateMajor(
//         @Param('facultyId') facultyId: string,
//         @Param('majorId') majorId: string,
//         @Body() updateMajorDto: UpdateMajorDto
//     ): Promise<ApiResponse<Faculty>> {
//         const updatedFaculty = await this.facultyService.updateMajorInFaculty(facultyId, majorId, updateMajorDto);
//         return new ApiResponse(
//             updatedFaculty,
//             "Major updated successfully",
//             HttpStatus.OK
//         );
//     }

//     @Delete(':facultyId/majors/:majorId')
//     async deleteMajor(
//         @Param('facultyId') facultyId: string,
//         @Param('majorId') majorId: string
//     ): Promise<ApiResponse<Faculty>> {
//         const updatedFaculty = await this.facultyService.removeMajorFromFaculty(facultyId, majorId);
//         return new ApiResponse(
//             updatedFaculty,
//             "Major deleted successfully",
//             HttpStatus.OK
//         );
//     }
// }

// import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
// import { MajorService } from "../../application/services/major.service";
// import { Major } from "../../domain/entities/major.entity";
// import { CreateMajorDto } from "../dtos/major/CreateMajor.dto";

// @Controller('majors')
// export class MajorController {
//     constructor(private readonly majorService: MajorService) { }

//     @Get()
//     async findAll(): Promise<Major[]> {
//         return await this.majorService.findAll();
//     }

//     @Get(':id')
//     async findOne(@Param('id') id: string): Promise<Major> {
//         return await this.majorService.findOne(id);
//     }

//     @Post()
//     async createMajor(@Body() createMajorDto: CreateMajorDto): Promise<Major> {
//         return await this.majorService.createMajor(createMajorDto);
//     }

//     @Patch(':id')
//     async updateMajor(@Param('id') id: string, @Body() updateMajorDto: CreateMajorDto): Promise<Major> {
//         return await this.majorService.updateMajor(id, updateMajorDto);
//     }

//     @Delete(':id')
//     async deleteMajor(@Param('id') id: string): Promise<Major> {
//         return await this.majorService.deleteMajor(id);
//     }
// }
import { Body, Controller, Delete, HttpStatus, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { GetCourseDto } from '../dtos/course/get-course.dto';
import { CreateUnitDto } from '../dtos/unit/create-unit.dto';
import { UpdateUnitDto } from '../dtos/unit/update-unit.dto';
import { mapToGetCourseDto } from '../mappers/course.mapper';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { AddUnitUseCase } from '../../application/use-cases/unit/add-unit.use-case';
import { RemoveUnitUseCase } from '../../application/use-cases/unit/remove-unit.use-case';
import { UpdateUnitUseCase } from '../../application/use-cases/unit/update-unit.use-case';

@Controller('courses')
export class UnitController {
	constructor(
		private readonly addUnitUseCase: AddUnitUseCase,
		private readonly updateUnitUseCase: UpdateUnitUseCase,
		private readonly removeUnitUseCase: RemoveUnitUseCase,
	) {}

	@ApiOperation({ summary: 'Agregar una nueva unidad a un curso' })
	@SwaggerApiResponse({
		status: 201,
		description: 'Unidad agregada correctamente',
	})
	@ApiParam({ name: 'courseId', type: String })
	@ApiBody({ type: CreateUnitDto })
	@Post(':courseId/units')
	async addUnit(@Param('courseId') courseId: string, @Body() dto: CreateUnitDto): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.addUnitUseCase.execute(courseId, dto);
		const responseDto = mapToGetCourseDto(course);

		return new ApiResponse(responseDto, 'Unidad agregada correctamente', HttpStatus.CREATED);
	}

	@ApiOperation({ summary: 'Actualizar una unidad de un curso' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Unidad actualizada correctamente',
	})
	@ApiParam({ name: 'courseId', type: String })
	@ApiParam({ name: 'unitId', type: String })
	@ApiBody({ type: UpdateUnitDto })
	@Patch(':courseId/units/:unitId')
	async updateUnit(
		@Param('courseId') courseId: string,
		@Param('unitId') unitId: string,
		@Body() dto: UpdateUnitDto,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.updateUnitUseCase.execute(courseId, unitId, dto);
		const responseDto = mapToGetCourseDto(course);

		return new ApiResponse(responseDto, 'Unidad actualizada correctamente', HttpStatus.OK);
	}

	@ApiOperation({ summary: 'Eliminar una unidad de un curso' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Unidad eliminada correctamente',
	})
	@ApiParam({ name: 'courseId', type: String })
	@ApiParam({ name: 'unitId', type: String })
	@Delete(':courseId/units/:unitId')
	async removeUnit(
		@Param('courseId') courseId: string,
		@Param('unitId') unitId: string,
	): Promise<ApiResponse<GetCourseDto>> {
		const course = await this.removeUnitUseCase.execute(courseId, unitId);
		const responseDto = mapToGetCourseDto(course);

		return new ApiResponse(responseDto, 'Unidad eliminada correctamente', HttpStatus.OK);
	}
}

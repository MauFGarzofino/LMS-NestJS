import { Body, Controller, Delete, Get, HttpStatus, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { CreateUnitDto } from '../dtos/unit/create-unit.dto';
import { UpdateUnitDto } from '../dtos/unit/update-unit.dto';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';
import { AddUnitUseCase } from '../../application/use-cases/unit/add-unit.use-case';
import { RemoveUnitUseCase } from '../../application/use-cases/unit/remove-unit.use-case';
import { UpdateUnitUseCase } from '../../application/use-cases/unit/update-unit.use-case';
import { GetUnitDto } from '../dtos/unit/get-unit.dto';
import { mapToGetUnitDto } from '../mappers/map-to-get-unit-dto.mapper';
import { GetUnitsUseCase } from '../../application/use-cases/unit/get-units.use-case';

@Controller('')
export class UnitController {
	constructor(
		private readonly addUnitUseCase: AddUnitUseCase,
		private readonly updateUnitUseCase: UpdateUnitUseCase,
		private readonly removeUnitUseCase: RemoveUnitUseCase,
		private readonly getUnitsUseCase: GetUnitsUseCase,
	) {}

	@Post('program/:programAcronym/course/:courseSlug/units')
	@ApiOperation({ summary: 'Agregar una nueva unidad a un curso' })
	@ApiParam({ name: 'programAcronym', type: String })
	@ApiParam({ name: 'courseSlug', type: String })
	@ApiBody({ type: CreateUnitDto })
	@SwaggerApiResponse({
		status: 201,
		description: 'Unidad agregada correctamente',
		type: GetUnitDto,
	})
	async addUnit(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Body() dto: CreateUnitDto,
	): Promise<ApiResponse<GetUnitDto>> {
		const unit = await this.addUnitUseCase.execute({ programAcronym, courseSlug, dto });
		const responseDto = mapToGetUnitDto(unit);
		return new ApiResponse(responseDto, 'Unidad agregada correctamente', HttpStatus.CREATED);
	}

	@Patch('program/:programAcronym/course/:courseSlug/units/:unitSlug')
	@ApiOperation({ summary: 'Actualizar una unidad de un curso' })
	@ApiParam({ name: 'programAcronym', type: String })
	@ApiParam({ name: 'courseSlug', type: String })
	@ApiParam({ name: 'unitSlug', type: String })
	@ApiBody({ type: UpdateUnitDto })
	@SwaggerApiResponse({ status: 200, description: 'Unidad actualizada correctamente' })
	async updateUnit(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
		@Body() dto: UpdateUnitDto,
	): Promise<ApiResponse<GetUnitDto>> {
		const unit = await this.updateUnitUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
			dto,
		});

		return new ApiResponse(mapToGetUnitDto(unit), 'Unidad actualizada correctamente');
	}

	@Delete('program/:programAcronym/courses/:courseSlug/units/:unitSlug')
	@ApiOperation({ summary: 'Eliminar una unidad de un curso' })
	@SwaggerApiResponse({ status: 200, description: 'Unidad eliminada correctamente' })
	@ApiParam({ name: 'programAcronym' })
	@ApiParam({ name: 'courseSlug' })
	@ApiParam({ name: 'unitSlug' })
	async removeUnit(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
		@Param('unitSlug') unitSlug: string,
	): Promise<ApiResponse<string>> {
		await this.removeUnitUseCase.execute({
			programAcronym,
			courseSlug,
			unitSlug,
		});

		return new ApiResponse('OK', 'Unidad eliminada correctamente');
	}

	@ApiOperation({ summary: 'Listar todas las unidades de un curso' })
	@SwaggerApiResponse({
		status: 200,
		description: 'Unidades obtenidas correctamente',
	})
	@Get('/program/:programAcronym/courses/:courseSlug/units')
	async getUnits(
		@Param('programAcronym') programAcronym: string,
		@Param('courseSlug') courseSlug: string,
	): Promise<ApiResponse<GetUnitDto[]>> {
		const units = await this.getUnitsUseCase.execute({
			programAcronym,
			courseSlug,
		});

		return new ApiResponse(
			units.map((u) =>
				mapToGetUnitDto({
					...u,
					topics: u.topics.map((t) => ({ ...t, subtopics: t.subtopics.map((s) => ({ ...s })) })),
				}),
			),
			'Unidades obtenidas correctamente',
		);
	}
}

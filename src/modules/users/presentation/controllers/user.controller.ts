import {
	Body,
	Controller,
	Delete,
	Get,
	HttpStatus,
	Param,
	Patch,
	Post,
	Query,
	Req,
} from '@nestjs/common';
import { UsersService } from '../../application/users.service';
import { CreateUserDto } from '../dtos/create-user.dto';
import { User } from '../../domain/user.entity';
import { ApiResponse } from 'src/utils/dtos/api-response.dto';
import { UpdateUserDto } from '../dtos/update-user.dto';
import { PaginatedApiResponse } from 'src/utils/dtos/pagination-response.dto';
import { PaginationQueryDto } from 'src/utils/dtos/pagination-query.dto';
import { GetUserDto } from '../dtos/get-user.dto';
import { mapToGetUserDto } from '../mappers/user.mapper';
import { buildPaginationInfo } from 'src/utils/build-pagination-info';
import { ApiBody, ApiOperation, ApiParam } from '@nestjs/swagger';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';

@Controller('users')
export class UserController {
	constructor(private userService: UsersService) {}

	@ApiOperation({ summary: 'Listar todos los usuarios con paginación' })
	@SwaggerApiResponse({ status: 401, description: 'No autenticado' })
	@Get()
	async findAll(
		@Query() pagination: PaginationQueryDto,
		@Req() request: Request,
	): Promise<PaginatedApiResponse<GetUserDto>> {
		const page = pagination.page ?? 1;
		const limit = pagination.limit ?? 5;

		const { results, totalCount } = await this.userService.findAll(page, limit);

		const baseUrl = `${request.url}`;
		const info = buildPaginationInfo(page, limit, totalCount, baseUrl);

		const message =
			results.length === 0
				? 'No results for this page'
				: 'Users fetched successfully';

		return new PaginatedApiResponse({
			results: results.map(mapToGetUserDto),
			info,
			message,
		});
	}

	@SwaggerApiResponse({
		status: 200,
		description: 'Usuario encontrado correctamente',
	})
	@SwaggerApiResponse({ status: 404, description: 'Usuario no encontrado' })
	@ApiOperation({ summary: 'Obtener un usuario por ID' })
	@ApiParam({ name: 'id', type: String, description: 'ID del usuario' })
	@Get(':id')
	async findOne(@Param('id') id: string): Promise<ApiResponse<GetUserDto>> {
		const user = await this.userService.findOne(id);

		return new ApiResponse(
			mapToGetUserDto(user),
			'User fetched successfully',
			HttpStatus.OK,
		);
	}

	@SwaggerApiResponse({
		status: 201,
		description: 'Usuario creado correctamente',
	})
	@SwaggerApiResponse({ status: 400, description: 'Datos inválidos' })
	@ApiOperation({ summary: 'Crear un nuevo usuario' })
	@ApiBody({ type: CreateUserDto })
	@Post()
	async createUser(
		@Body() createUserDto: CreateUserDto,
	): Promise<ApiResponse<User>> {
		const user = await this.userService.createUser(createUserDto);
		return new ApiResponse(
			user,
			'User created successfully',
			HttpStatus.CREATED,
		);
	}

	@SwaggerApiResponse({
		status: 200,
		description: 'Usuario actualizado correctamente',
	})
	@SwaggerApiResponse({ status: 404, description: 'Usuario no encontrado' })
	@ApiOperation({ summary: 'Actualizar usuario por ID' })
	@ApiParam({ name: 'id', type: String })
	@ApiBody({ type: UpdateUserDto })
	@Patch(':id')
	async updateUser(
		@Param('id') id: string,
		@Body() updateUserDto: UpdateUserDto,
	): Promise<ApiResponse<User>> {
		const user = await this.userService.updateUser(id, updateUserDto);
		return new ApiResponse(user, 'User updated successfully', HttpStatus.OK);
	}

	@SwaggerApiResponse({
		status: 200,
		description: 'Usuario eliminado correctamente',
	})
	@SwaggerApiResponse({ status: 404, description: 'Usuario no encontrado' })
	@ApiOperation({ summary: 'Eliminar usuario por ID' })
	@ApiParam({ name: 'id', type: String })
	@Delete(':id')
	@Delete(':id')
	async deleteUser(@Param('id') id: string): Promise<ApiResponse<User>> {
		const user = await this.userService.deleteUser(id);
		return new ApiResponse(user, 'User deleted successfully', HttpStatus.OK);
	}
}

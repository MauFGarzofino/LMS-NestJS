import { Body, Controller, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Query, Req } from "@nestjs/common";
import { UsersService } from "../../application/users.service";
import { CreateUserDto } from "../dtos/CreateUser.dto";
import { User } from "../../domain/user.entity";
import { ApiResponse } from "src/utils/dtos/api-response.dto";
import { UpdateUserDto } from "../dtos/UpdateUser.dto";
import { PaginatedApiResponse, PaginationInfo } from "src/utils/dtos/pagination-response.dto";
import { PaginationQueryDto } from "src/utils/dtos/pagination-query.dto";
import { GetUserDto } from "../dtos/getUserDto";
import { mapToGetUserDto } from "../mappers/user.mapper";

@Controller('users')
export class UserController {
  constructor(private userService: UsersService) { }

  @Get()
  async findAll(
    @Query() pagination: PaginationQueryDto,
    @Req() request: Request,
  ): Promise<PaginatedApiResponse<GetUserDto>> {
    const page = pagination.page ?? 1;
    const limit = pagination.limit ?? 5;

    const { results, totalCount } = await this.userService.findAll(page, limit);
    const pageCount = Math.ceil(totalCount / limit);

    const message =
      results.length === 0
        ? 'No results for this page'
        : 'Users fetched successfully';

    const info: PaginationInfo = {
      page,
      limit,
      totalCount,
      pageCount,
      hasNextPage: page < pageCount,
      hasPreviousPage: page > 1,
      next: page < pageCount ? `${request.url}?page=${page + 1}&limit=${limit}` : null,
      previous: page > 1 ? `${request.url}?page=${page - 1}&limit=${limit}` : null,
    };

    return new PaginatedApiResponse({
      results: results.map(mapToGetUserDto),
      info,
      message,
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<ApiResponse<User>> {
    const user = await this.userService.findOne(id);
    return new ApiResponse(
      user,
      "User fetched successfully",
      HttpStatus.OK);
  }

  @Post()
  async createUser(@Body() createUserDto: CreateUserDto): Promise<ApiResponse<User>> {
    const user = await this.userService.createUser(createUserDto);
    return new ApiResponse(
      user,
      "User created successfully",
      HttpStatus.CREATED);
  }

  @Patch(':id')
  async updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto): Promise<ApiResponse<User>> {
    const user = await this.userService.updateUser(id, updateUserDto);
    return new ApiResponse(
      user,
      "User updated successfully",
      HttpStatus.OK);
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: string): Promise<ApiResponse<User>> {
    const user = await this.userService.deleteUser(id);
    return new ApiResponse(
      user,
      "User deleted successfully",
      HttpStatus.OK);
  }
}
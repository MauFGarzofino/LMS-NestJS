import { Body, Controller, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
import { UsersService } from "../../application/services/users.service";
import { CreateUserDto } from "../dtos/CreateUser.dto";
import { User } from "../../domain/user.entity";
import { ApiResponse } from "src/utils/dtos/api-response.dto";
import { InfinityPaginationResponseDto } from "src/utils/dtos/infinity-pagination-response.dto";
import { UpdateUserDto } from "../dtos/UpdateUser.dto";

@Controller('users')
export class UserController {
  constructor(private userService: UsersService) { }

  @Get()
  async findAll(
    @Query("page", new ParseIntPipe()) page: number = 1,
    @Query("limit", new ParseIntPipe()) limit: number = 10
  ): Promise<ApiResponse<InfinityPaginationResponseDto<User>>> {
    const paginationResult = await this.userService.findAll(page, limit);

    return new ApiResponse<InfinityPaginationResponseDto<User>>(
      paginationResult,
      "Users fetched successfully",
      HttpStatus.OK
    );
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
    console.log("Controlelr - createUserDto", createUserDto);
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
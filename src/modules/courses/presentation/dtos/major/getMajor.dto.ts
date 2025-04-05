import { Expose, Type } from "class-transformer";

export class MajorConfigurationDto {
  @Expose()
  color?: string;

  @Expose()
  domain?: string;

  @Expose()
  adminId?: string;
}

export class GetMajorDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  facultyName: string;

  @Expose()
  description?: string;

  @Expose()
  code: string;

  @Expose()
  image?: string;

  @Expose()
  isActive?: boolean;

  @Expose()
  @Type(() => MajorConfigurationDto)
  configuration?: MajorConfigurationDto;

  @Expose()
  courseIds?: string[];

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}

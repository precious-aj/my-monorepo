import { IsOptional, IsEnum, IsInt, IsString } from 'class-validator';
import { ProjectStatus } from './project-status.enum';

export class UpdateProjectDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;

  @IsOptional()
  @IsInt()
  customerId?: number;
}

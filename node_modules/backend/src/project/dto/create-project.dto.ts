import { IsString, IsEnum, IsInt } from 'class-validator';
import { ProjectStatus } from './project-status.enum';

export class CreateProjectDto {
  @IsInt()
  customerId!: number;    // <-- note the !

  @IsString()
  title!: string;        // <-- note the !

  @IsEnum(ProjectStatus)
  status!: ProjectStatus; // <-- if needed, add ! here too
}


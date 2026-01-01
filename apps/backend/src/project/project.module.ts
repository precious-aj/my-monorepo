import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectController } from './project.controller';
import { ProjectService } from './project.service';
import { Project } from './project.entity';
import { Customer } from '../customer/customer.entity'; // ✅ import Customer

@Module({
  imports: [
    TypeOrmModule.forFeature([Project, Customer]) // ✅ include Customer here
  ],
  controllers: [ProjectController],
  providers: [ProjectService],
})
export class ProjectModule {}

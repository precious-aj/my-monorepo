import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './project.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { Customer } from '../customer/customer.entity';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,

    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  // ✅ Create new project
  async create(createDto: CreateProjectDto): Promise<Project> {
    const { title, status, customerId } = createDto;

    const customer = await this.customerRepository.findOne({
      where: { id: customerId },
    });

    if (!customer) {
      throw new NotFoundException(`Customer with ID ${customerId} not found`);
    }

    const project = this.projectRepository.create({
      title,
      status,
      customer,
    });

    return this.projectRepository.save(project);
  }

  // ✅ Get all projects (include customer)
  findAll(): Promise<Project[]> {
    return this.projectRepository.find({ relations: ['customer'] });
  }

  // ✅ Get one project by ID
  async findOne(id: number): Promise<Project> {
    const project = await this.projectRepository.findOne({
      where: { id },
      relations: ['customer'],
    });

    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    return project;
  }

  // ✅ Update project properly
  async update(id: number, updateDto: UpdateProjectDto): Promise<Project> {
    const project = await this.projectRepository.findOne({
      where: { id },
      relations: ['customer'],
    });

    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    // If customerId is provided, validate and attach the customer
    if (updateDto.customerId) {
      const customer = await this.customerRepository.findOne({
        where: { id: updateDto.customerId },
      });

      if (!customer) {
        throw new NotFoundException(
          `Customer with ID ${updateDto.customerId} not found`,
        );
      }

      project.customer = customer;
    }

    // Merge and save updated fields
    Object.assign(project, updateDto);
    return this.projectRepository.save(project);
  }

  // ✅ Delete project
  async remove(id: number): Promise<{ message: string }> {
    const result = await this.projectRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    return { message: `✅ Project with ID ${id} deleted successfully.` };
  }
}

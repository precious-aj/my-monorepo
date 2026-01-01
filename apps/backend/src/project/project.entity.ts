// apps/backend/src/project/project.entity.ts

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Customer } from '../customer/customer.entity';
import { ProjectStatus } from './dto/project-status.enum';

@Entity()
export class Project {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({ type: 'text' })
  status!: ProjectStatus;

  @ManyToOne(() => Customer, customer => customer.projects, { eager: true })
  customer!: Customer;
}


// apps/backend/src/data-source.ts

import { DataSource } from 'typeorm';
import { Project } from './project/project.entity';
import { Customer } from './customer/customer.entity';

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: 'db.sqlite',
  entities: [Project, Customer],
  migrations: ['dist/migrations/*.js'], // ✅ FIXED
});


import { AppDataSource } from '../data-source';
import { Customer } from '../customer/customer.entity';
import { Project } from '../project/project.entity';
import { DeepPartial } from 'typeorm';



async function seed() {
  await AppDataSource.initialize();

  const customerRepository = AppDataSource.getRepository(Customer);
  const projectRepository = AppDataSource.getRepository(Project);

  const existingCustomer = await customerRepository.findOneBy({ email: 'john@example.com' });

  let customer;
  
  if (!existingCustomer) {
    customer = customerRepository.create({
      name: 'John Doe',
      email: 'john@example.com',
    });
    await customerRepository.save(customer);
  } else {
    customer = existingCustomer;
  }

  // Create a project
  const project = projectRepository.create({
    title: 'Website Redesign',
    status: 'planned',
    customer: customer,
  } as DeepPartial<Project>);
  

  await projectRepository.save(project);

  console.log('✅ Seed complete.');
  process.exit(0);
}

seed().catch((error) => {
  console.error('❌ Seed error:', error);
  process.exit(1);
});

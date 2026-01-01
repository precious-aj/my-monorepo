import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomerController } from './customer.controller';
import { CustomerService } from './customer.service';
import { Customer } from './customer.entity'; // or correct path to your entity

@Module({
  imports: [TypeOrmModule.forFeature([Customer])], // <-- Needed for DB access
  controllers: [CustomerController],
  providers: [CustomerService], // <-- Needed to inject service
})
export class CustomerModule {}

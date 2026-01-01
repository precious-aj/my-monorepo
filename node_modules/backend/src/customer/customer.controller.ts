import {
    Controller,
    Get,
    Post,
    Param,
    Body,
    Delete,
    ParseIntPipe,
  } from '@nestjs/common';
  import { CustomerService } from './customer.service';
  import { CreateCustomerDto } from './dto/create-customer.dto';
  
  @Controller('customer')
  export class CustomerController {
    // ✅ Inject the CustomerService
    constructor(private readonly customerService: CustomerService) {}
  
    @Post()
    create(@Body() dto: CreateCustomerDto) {
      return this.customerService.create(dto);
    }
  
    @Get()
    findAll() {
      return this.customerService.findAll();
    }
  
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
      return this.customerService.findOne(id);
    }
  
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
      return this.customerService.remove(id);
    }
  }
  
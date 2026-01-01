import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { CustomerModule } from './customer/customer.module';
import { ProjectModule } from './project/project.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite', // or 'postgres', etc.
      database: 'db.sqlite', // or your database config
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // Only for dev!
    }),
    CustomerModule,
    ProjectModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}


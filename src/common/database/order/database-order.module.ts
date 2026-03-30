import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database.module';
import { OrderRepository } from './repositories/order.repository';

@Module({
  imports: [DatabaseModule],
  providers: [OrderRepository],
  exports: [OrderRepository],
})
export class DatabaseOrderModule {}
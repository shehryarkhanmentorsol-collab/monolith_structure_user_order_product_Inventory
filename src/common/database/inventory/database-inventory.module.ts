import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database.module';
import { InventoryRepository } from './repositories/inventory.repository';

@Module({
  imports: [DatabaseModule],
  providers: [InventoryRepository],
  exports: [InventoryRepository],
})
export class DatabaseInventoryModule {}
import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { DatabaseOrderModule } from '../common/database/order/database-order.module';
import { UserModule } from '../user/user.module';

@Module({
  imports: [
    DatabaseOrderModule,
    UserModule,
  ],
  controllers: [OrderController],
  providers: [OrderService],
  exports: [OrderService],
})
export class OrderModule {}
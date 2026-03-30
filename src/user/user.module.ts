import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { DatabaseUserModule } from '../common/database/user/database-user.module';

@Module({
  imports: [DatabaseUserModule],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],   // exported so OrderService can call it
})
export class UserModule {}
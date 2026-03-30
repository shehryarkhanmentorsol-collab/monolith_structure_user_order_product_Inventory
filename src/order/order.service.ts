import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { OrderRepository } from '../common/database/order/repositories/order.repository';
import { UserService } from '../user/user.service';
import { OrderReadModel } from './models/order-read.model';
import { CreateOrderModel } from './models/create-order.model';

@Injectable()
export class OrderService {
  constructor(
    private readonly orderRepository: OrderRepository,
    // Service-to-service call — prepares us for microservices later
    private readonly userService: UserService,
  ) {}

  async findAll(): Promise<OrderReadModel[]> {
    try {
      return await this.orderRepository.findAll();
    } catch (error) {
      throw new InternalServerErrorException('Failed to retrieve orders');
    }
  }

  async findById(id: string): Promise<OrderReadModel> {
    try {
      const order = await this.orderRepository.findById(id);
      if (!order) throw new NotFoundException(`Order with id ${id} not found`);
      return order;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to retrieve order');
    }
  }

  async findByUserId(userId: string): Promise<OrderReadModel[]> {
    try {
      // Verify the user exists first — this is a service-to-service call
      await this.userService.findById(userId);
      return await this.orderRepository.findByUserId(userId);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to retrieve user orders');
    }
  }

  async create(model: CreateOrderModel): Promise<OrderReadModel> {
    try {
      // Verify user exists before creating order — service-to-service call
      await this.userService.findById(model.userId);
      return await this.orderRepository.create(model);
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Failed to create order');
    }
  }
}
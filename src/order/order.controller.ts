import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorators';
import { CreateOrderRequestDto } from './dto/request/create-order-request.dto';
import { OrderResponseDto } from './dto/response/order-response.dto';
import { CreateOrderModel } from './models/create-order.model';

@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get()
  async findAll(): Promise<OrderResponseDto[]> {
    const orders = await this.orderService.findAll();
    return orders.map(OrderResponseDto.fromModel);
  }

  @Get('my')
  async findMyOrders(
    @CurrentUser() currentUser: { id: string },
  ): Promise<OrderResponseDto[]> {
    const orders = await this.orderService.findByUserId(currentUser.id);
    return orders.map(OrderResponseDto.fromModel);
  }

  
  @Get(':id')
  async findById(@Param('id') id: string): Promise<OrderResponseDto> {
    const order = await this.orderService.findById(id);
    return OrderResponseDto.fromModel(order);
  }

  
  @Post()
  async create(
    @Body() dto: CreateOrderRequestDto,
    @CurrentUser() currentUser: { id: string },
  ): Promise<OrderResponseDto> {
    const model = CreateOrderModel.fromDto(dto, currentUser.id);
    const order = await this.orderService.create(model);
    return OrderResponseDto.fromModel(order);
  }
}
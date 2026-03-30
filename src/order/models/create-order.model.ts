import { CreateOrderRequestDto } from '../dto/request/create-order-request.dto';

export class CreateOrderModel {
  title: string;
  description: string;
  userId: string;

  static fromDto(dto: CreateOrderRequestDto, userId: string): CreateOrderModel {
    const model = new CreateOrderModel();
    model.title = dto.title;
    model.description = dto.description ?? '';
    model.userId = userId;
    return model;
  }
}
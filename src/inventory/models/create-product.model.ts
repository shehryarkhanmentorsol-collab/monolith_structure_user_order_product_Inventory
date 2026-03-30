import { CreateProductRequestDto } from '../dto/request/create-product-request.dto';

export class CreateProductModel {
  name: string;
  description: string;
  stock: number;
  price: number;

  static fromDto(dto: CreateProductRequestDto): CreateProductModel {
    const model = new CreateProductModel();
    model.name = dto.name;
    model.description = dto.description ?? '';
    model.stock = dto.stock;
    model.price = dto.price;
    return model;
  }
}
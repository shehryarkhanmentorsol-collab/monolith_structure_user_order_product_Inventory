import { UpdateStockRequestDto } from '../dto/request/update-stock-request.dto';

export class UpdateStockModel {
  stock: number;

  static fromDto(dto: UpdateStockRequestDto): UpdateStockModel {
    const model = new UpdateStockModel();
    model.stock = dto.stock;
    return model;
  }
}

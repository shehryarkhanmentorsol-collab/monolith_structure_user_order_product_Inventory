import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateProductRequestDto } from './dto/request/create-product-request.dto';
import { UpdateStockRequestDto } from './dto/request/update-stock-request.dto';
import { ProductListResponseDto } from './dto/response/product-list-response.dto';
import { ProductDetailResponseDto } from './dto/response/product-detail-response.dto';
import { CreateProductModel } from './models/create-product.model';
import { UpdateStockModel } from './models/update-stock.model';

@UseGuards(JwtAuthGuard)
@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  async findAll(): Promise<ProductListResponseDto[]> {
    const items = await this.inventoryService.findAll();
    return items.map(ProductListResponseDto.fromModel);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<ProductDetailResponseDto> {
    const item = await this.inventoryService.findById(id);
    return ProductDetailResponseDto.fromModel(item);
  }

  @Post()
  async create(@Body() dto: CreateProductRequestDto): Promise<ProductDetailResponseDto> {
    const model = CreateProductModel.fromDto(dto);
    const item = await this.inventoryService.create(model);
    return ProductDetailResponseDto.fromModel(item);
  }

  @Patch(':id/stock')
  async updateStock(
    @Param('id') id: string,
    @Body() dto: UpdateStockRequestDto,
  ): Promise<ProductDetailResponseDto> {
    const model = UpdateStockModel.fromDto(dto);
    const item = await this.inventoryService.updateStock(id, model);
    return ProductDetailResponseDto.fromModel(item);
  }
}
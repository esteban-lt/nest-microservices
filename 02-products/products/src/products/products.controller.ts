import { Controller, HttpStatus, ParseIntPipe } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';
import { MessagePattern, Payload, RpcException } from '@nestjs/microservices';

const parseId = new ParseIntPipe({
  exceptionFactory: (message) =>
    new RpcException({ status: HttpStatus.BAD_REQUEST, message }),
});

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @MessagePattern({ cmd: 'create' })
  create(@Payload() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @MessagePattern({ cmd: 'find-all' })
  findAll(@Payload() paginationDto: PaginationDto) {
    return this.productsService.findAll(paginationDto);
  }

  @MessagePattern({ cmd: 'find-one' })
  findOne(@Payload('id', parseId) id: number) {
    return this.productsService.findOne(id);
  }

  @MessagePattern({ cmd: 'update' })
  update(@Payload() updateProductDto: UpdateProductDto) {
    return this.productsService.update(updateProductDto.id, updateProductDto);
  }

  @MessagePattern({ cmd: 'soft-delete' })
  softDelete(@Payload('id', parseId) id: number) {
    return this.productsService.softDelete(id);
  }

  @MessagePattern({ cmd: 'delete' })
  remove(@Payload('id', parseId) id: number) {
    return this.productsService.remove(id);
  }
}

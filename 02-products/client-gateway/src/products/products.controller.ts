import { Body, Controller, Delete, Get, Inject, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { PRODUCTS_SERVICE } from '../config/services.js';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { PaginationDto } from '../common/dto/pagination.dto.js';
import { catchError } from 'rxjs';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

@Controller('products')
export class ProductsController {
  
  constructor(
    @Inject(PRODUCTS_SERVICE) private readonly productsClient: ClientProxy, 
  ) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsClient
      .send({ cmd: 'create' }, createProductDto)
      .pipe(catchError(error => {
        throw new RpcException(error);
      }));
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.productsClient
      .send({ cmd: 'find-all' }, paginationDto)
      .pipe(catchError(error => {
        throw new RpcException(error);
      }));
  }

  @Get(':id')
  async findById(@Param('id', ParseIntPipe) id: number) {
    return this.productsClient
      .send({ cmd: 'find-one' }, { id })
      .pipe(catchError(error => {
        throw new RpcException(error);
      }));

    /*try {
      const product = await firstValueFrom(this.productsClient.send({ cmd: 'find-one' }, { id }));
      return product;
    } catch(error) {
      throw new RpcException(error as any);
    }*/
  }

  @Patch(':id')
  updateById(@Param('id', ParseIntPipe) id: number, @Body() updateProductDto: UpdateProductDto) {
    return this.productsClient
      .send({ cmd: 'update' }, {
        id,
        ...updateProductDto,
      })
      .pipe(catchError(error => {
        throw new RpcException(error);
      }));
  }

  @Patch(':id/soft-delete')
  softDeleteById(@Param('id', ParseIntPipe) id: number) {
    return this.productsClient
      .send({ cmd: 'soft-delete' }, { id })
      .pipe(catchError(error => {
        throw new RpcException(error);
      }));
  }

  @Delete(':id')
  deleteById(@Param('id', ParseIntPipe) id: number) {
    return this.productsClient
      .send({ cmd: 'delete' }, { id })
      .pipe(catchError(error => {
        throw new RpcException(error);
      }));
  }
}

import { Controller, Get, Post, Body, Param, Inject, ParseUUIDPipe, Query, Patch } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { ORDERS_SERVICE } from '../config/services.js';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { OrderPaginationDto } from './dto/order-pagination.dto.js';
import { ChangeStatusDto } from './dto/change-status.dto.js';

@Controller('orders')
export class OrdersController {
  constructor(
    @Inject(ORDERS_SERVICE) private readonly ordersClient: ClientProxy,
  ) {}

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersClient
      .send('createOrder', createOrderDto)
      .pipe(catchError(error => {
        throw new RpcException(error);
      }));
  }

  @Get()
  findAll(@Query() orderPaginationDto: OrderPaginationDto) {
    return this.ordersClient
      .send('findAllOrders', orderPaginationDto)
      .pipe(catchError(error => {
        throw new RpcException(error);
      }));
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.ordersClient
      .send('findOneOrder', { 
        id 
      })
      .pipe(catchError(error => {
        throw new RpcException(error);
      }));
  }

  @Patch(':id')
  changeStatus(
    @Param('id', ParseUUIDPipe) id: string, 
    @Body() changeStatusDto: ChangeStatusDto
  ) {
    return this.ordersClient
      .send('changeOrderStatus', { 
        id,
        status: changeStatusDto.status,
      })
      .pipe(catchError(error => {
        throw new RpcException(error);
      }));
  }
}

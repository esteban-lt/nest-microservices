import { HttpStatus, Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { RpcException } from '@nestjs/microservices';
import { OrderPaginationDto } from './dto/order-pagination.dto.js';
import { ChangeStatusDto } from './dto/change-status.dto.js';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createOrderDto: CreateOrderDto) {
    const order = await this.prisma.order.create({
      data: createOrderDto
    });

    return order;
  }

  async findAll(orderPaginationDto: OrderPaginationDto) {
    const { limit, page, status } = orderPaginationDto;

    const ordersCount = await this.prisma.order.count({ where: { status } });

    const items = ordersCount;
    const pages = Math.ceil(ordersCount / limit);

    const orders = await this.prisma.order.findMany({
      where: { status },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'asc' },
    });
    
    return {
      data: orders,
      items,
      pages,
      currentPage: page,
    };
  }

  async findOne(id: string) {
    const order = await this.prisma.order.findUnique({ where: { id } });

    if(!order) throw new RpcException({
      status: HttpStatus.NOT_FOUND,
      message: 'order not found',
    });

    return order;
  }

  async changeStatus(changeStatusDto: ChangeStatusDto) {
    const { id, status } = changeStatusDto;

    await this.findOne(id);

    const order = await this.prisma.order.update({
      where: { id },
      data: {
        status,
      },
    });

    return order;
  }
}

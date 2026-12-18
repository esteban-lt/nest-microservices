import { HttpStatus, Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';

@Injectable()
export class ProductsService {

  constructor(
    private prisma: PrismaService
  ) {}

  async create(createProductDto: CreateProductDto) {
    const product = await this.prisma.product.create({
      data: createProductDto,
    });

    return product;
  }

  async findAll(paginationDto: PaginationDto) {
    const { page, limit } = paginationDto;

    const productsCount = await this.prisma.product.count({ where: { isAvailable: true } });

    const items = productsCount;
    const pages = Math.ceil(productsCount / limit);
    
    const products = await this.prisma.product.findMany({
      where: { isAvailable: true },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { id: 'asc' },
    });

    return {
      data: products,
      items,
      pages,
      currentPage: page,
    };
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({ 
      where: { 
        id,
        isAvailable: true,
      },
    });

    if(!product) throw new RpcException({
      status: HttpStatus.NOT_FOUND,
      message: 'product not found',
    });

    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const { id: _, ...rest } = updateProductDto;    

    await this.findOne(id);

    const product = await this.prisma.product.update({
      where: { id },
      data: rest,
    });

    return product;
  }

  async softDelete(id: number) {
    await this.findOne(id);
    
    const product = await this.prisma.product.update({
      where: { id },
      data: {
        isAvailable: false,
      }
    });

    return product;
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.product.delete({ where: { id } });
  }
}

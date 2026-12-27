import { IsEnum, IsOptional } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto.js';
import { OrderStatus } from '../enums/order-status.enum.js';

export class OrderPaginationDto extends PaginationDto {

  @IsOptional()
  @IsEnum(OrderStatus)
  status: OrderStatus;
}

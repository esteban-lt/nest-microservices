import { IsEnum } from 'class-validator';
import { OrderStatus } from '../enums/order-status.enum.js';

export class ChangeStatusDto {

  @IsEnum(OrderStatus)
  status: OrderStatus;
}
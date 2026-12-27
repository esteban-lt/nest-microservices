import { IsEnum, IsUUID } from 'class-validator';
import { OrderStatus } from '../../generated/prisma/enums.js';

export class ChangeStatusDto {

  @IsUUID()
  id: string;

  @IsEnum(OrderStatus)
  status: OrderStatus;
}
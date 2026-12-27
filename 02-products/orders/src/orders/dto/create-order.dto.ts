import { IsInt, IsPositive } from 'class-validator';

export class CreateOrderDto {

  @IsPositive()
  totalAmount: number;

  @IsInt()
  @IsPositive()
  totalItems: number;
}

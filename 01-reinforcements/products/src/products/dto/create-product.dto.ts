import { Type } from 'class-transformer';
import { IsOptional, IsPositive, IsString } from 'class-validator';

export class CreateProductDto {

  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsPositive()
  @Type(() => Number)
  price: number;
}

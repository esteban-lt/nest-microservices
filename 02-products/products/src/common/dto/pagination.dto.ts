import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsPositive, Max } from 'class-validator';

export class PaginationDto {

  @IsInt()
  @IsPositive()
  @IsOptional()
  @Type(() => Number)
  page: number = 1;

  @IsInt()
  @IsPositive()
  @Max(100)
  @IsOptional()
  @Type(() => Number)
  limit: number = 10;
}

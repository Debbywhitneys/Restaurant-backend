// src/food-order/dto/create-food-order.dto.ts
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
} from 'class-validator';

export class CreateFoodOrderDto {
  @IsNotEmpty()
  @IsNumber()
  order_id: number;

  @IsNotEmpty()
  @IsNumber()
  food_item_id: number;

  @IsNotEmpty()
  @IsNumber()
  quantity: number;

  @IsNotEmpty()
  @IsNumber()
  unit_price: number;

  @IsOptional()
  @IsString()
  special_instructions?: string;

  @IsOptional()
  @IsEnum(['ordered', 'preparing', 'ready', 'served'])
  status?: string;

  @IsOptional()
  @IsNumber()
  prepared_by?: number;
}

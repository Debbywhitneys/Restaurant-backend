// src/order/dto/create-order.dto.ts
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateFoodOrderDto } from '../../food-order/dto/create-food-order.dto';

export class CreateOrderDto {
  @IsNotEmpty()
  @IsNumber()
  customer_id: number;

  @IsNotEmpty()
  @IsNumber()
  staff_id: number;

  @IsOptional()
  @IsNumber()
  table_id?: number;

  @IsOptional()
  @IsNumber()
  shipper_id?: number;

  @IsNotEmpty()
  @IsEnum(['dine-in', 'delivery', 'takeaway'])
  order_type: string;

  @IsOptional()
  @IsEnum([
    'pending',
    'confirmed',
    'preparing',
    'ready',
    'delivered',
    'completed',
    'cancelled',
  ])
  status?: string;

  @IsOptional()
  @IsNumber()
  total_amount?: number;

  @IsOptional()
  @IsString()
  special_instructions?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateFoodOrderDto)
  food_orders?: CreateFoodOrderDto[];
}

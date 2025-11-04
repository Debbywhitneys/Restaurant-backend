// src/order-cancellation/dto/create-order-cancellation.dto.ts
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
} from 'class-validator';

export class CreateOrderCancellationDto {
  @IsNotEmpty()
  @IsNumber()
  order_id: number;

  @IsNotEmpty()
  @IsEnum(['customer', 'staff', 'system', 'kitchen', 'delivery'])
  cancelled_by_type: string;

  @IsOptional()
  @IsNumber()
  cancelled_by_customer_id?: number;

  @IsOptional()
  @IsNumber()
  cancelled_by_staff_id?: number;

  @IsNotEmpty()
  @IsString()
  reason: string;

  @IsOptional()
  @IsNumber()
  refund_amount?: number;

  @IsOptional()
  @IsEnum(['pending', 'processed', 'rejected'])
  refund_status?: string;
}

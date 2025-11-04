// src/payment/dto/create-payment.dto.ts
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
  IsJSON,
} from 'class-validator';

export class CreatePaymentDto {
  @IsNotEmpty()
  @IsNumber()
  order_id: number;

  @IsNotEmpty()
  @IsNumber()
  customer_id: number;

  @IsNotEmpty()
  @IsNumber()
  amount: number;

  @IsNotEmpty()
  @IsEnum([
    'cash',
    'credit_card',
    'debit_card',
    'digital_wallet',
    'bank_transfer',
  ])
  payment_method: string;

  @IsOptional()
  @IsEnum(['pending', 'completed', 'failed', 'refunded', 'partially_refunded'])
  payment_status?: string;

  @IsOptional()
  @IsString()
  transaction_id?: string;

  @IsOptional()
  @IsJSON()
  payment_details?: any;

  @IsOptional()
  @IsNumber()
  processed_by?: number;
}

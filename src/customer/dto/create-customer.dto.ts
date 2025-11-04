// src/customer/dto/create-customer.dto.ts
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
  IsDateString,
} from 'class-validator';

export class CreateCustomerDto {
  @IsNotEmpty()
  @IsString()
  customer_name: string;

  @IsOptional()
  @IsString()
  mobile_no?: string;

  @IsOptional()
  @IsDateString()
  date_of_birth?: string;

  @IsOptional()
  @IsNumber()
  loyalty_points?: number;

  @IsOptional()
  @IsEnum(['cash', 'credit_card', 'debit_card', 'digital_wallet'])
  preferred_payment_method?: string;

  @IsNotEmpty()
  @IsNumber()
  user_id: number;
}

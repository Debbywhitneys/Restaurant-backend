// src/table-booking/dto/create-table-booking.dto.ts
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsEnum,
  IsDateString,
} from 'class-validator';

export class CreateTableBookingDto {
  @IsNotEmpty()
  @IsNumber()
  customer_id: number;

  @IsNotEmpty()
  @IsNumber()
  table_id: number;

  @IsNotEmpty()
  @IsDateString()
  booking_date: string;

  @IsNotEmpty()
  @IsString()
  booking_time: string;

  @IsNotEmpty()
  @IsNumber()
  party_size: number;

  @IsOptional()
  @IsEnum(['pending', 'confirmed', 'cancelled', 'completed', 'no-show'])
  status?: string;

  @IsOptional()
  @IsString()
  special_requests?: string;

  @IsOptional()
  @IsNumber()
  created_by?: number;
}

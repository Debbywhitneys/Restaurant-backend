// src/restaurant-table/dto/create-restaurant-table.dto.ts
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsBoolean,
  IsJSON,
} from 'class-validator';

export class CreateRestaurantTableDto {
  @IsNotEmpty()
  @IsString()
  table_number: string;

  @IsNotEmpty()
  @IsString()
  location: string;

  @IsNotEmpty()
  @IsNumber()
  capacity: number;

  @IsOptional()
  @IsBoolean()
  is_available?: boolean;

  @IsOptional()
  @IsString()
  table_features?: string;
}

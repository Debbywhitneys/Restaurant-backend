// src/food-item/dto/create-food-item.dto.ts
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsBoolean,
  IsArray,
} from 'class-validator';

export class CreateFoodItemDto {
  @IsNotEmpty()
  @IsString()
  food_name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNotEmpty()
  @IsNumber()
  price: number;

  @IsOptional()
  @IsBoolean()
  is_available?: boolean;

  @IsOptional()
  @IsNumber()
  preparation_time?: number;

  @IsOptional()
  @IsString()
  image_url?: string;

  @IsOptional()
  @IsNumber()
  spice_level?: number;

  @IsOptional()
  @IsArray()
  allergens?: string[];

  @IsNotEmpty()
  @IsNumber()
  category_id: number;
}

// src/staff-role/dto/create-staff-role.dto.ts
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsBoolean,
  IsJSON,
} from 'class-validator';

export class CreateStaffRoleDto {
  @IsNotEmpty()
  @IsString()
  role_name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  permissions?: string;

  @IsOptional()
  @IsNumber()
  base_salary?: number;

  @IsOptional()
  @IsBoolean()
  is_management?: boolean;
}

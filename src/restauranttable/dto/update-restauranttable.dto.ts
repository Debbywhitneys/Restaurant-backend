import { PartialType } from '@nestjs/mapped-types';
import { CreateRestaurantTableDto } from './create-restauranttable.dto';

export class UpdateRestauranttableDto extends PartialType(
  CreateRestaurantTableDto,
) {}

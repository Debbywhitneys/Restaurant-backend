import { PartialType } from '@nestjs/mapped-types';
import { CreateOrderCancellationDto } from './create-ordercancellation.dto';

export class UpdateOrdercancellationDto extends PartialType(
  CreateOrderCancellationDto,
) {}

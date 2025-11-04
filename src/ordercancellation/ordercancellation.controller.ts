import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { OrdercancellationService } from './ordercancellation.service';
import { CreateOrderCancellationDto } from './dto/create-ordercancellation.dto';
import { UpdateOrdercancellationDto } from './dto/update-ordercancellation.dto';

@Controller('ordercancellation')
export class OrdercancellationController {
  constructor(
    private readonly ordercancellationService: OrdercancellationService,
  ) {}

  @Post()
  create(@Body() createOrdercancellationDto: CreateOrderCancellationDto) {
    return this.ordercancellationService.create(createOrdercancellationDto);
  }

  @Get()
  findAll() {
    return this.ordercancellationService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordercancellationService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateOrdercancellationDto: UpdateOrdercancellationDto,
  ) {
    return this.ordercancellationService.update(
      +id,
      updateOrdercancellationDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ordercancellationService.remove(+id);
  }
}

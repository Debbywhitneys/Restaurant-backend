import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { TableBookingService } from './table-booking.service';
import { CreateTableBookingDto } from './dto/create-table-booking.dto';
import { UpdateTableBookingDto } from './dto/update-table-booking.dto';

@Controller('table-booking')
export class TableBookingController {
  constructor(private readonly tableBookingService: TableBookingService) {}

  @Post()
  create(@Body() createTableBookingDto: CreateTableBookingDto) {
    return this.tableBookingService.create(createTableBookingDto);
  }

  @Get()
  findAll() {
    return this.tableBookingService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tableBookingService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateTableBookingDto: UpdateTableBookingDto,
  ) {
    return this.tableBookingService.update(+id, updateTableBookingDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tableBookingService.remove(+id);
  }
}

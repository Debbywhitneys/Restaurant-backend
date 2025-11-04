import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { FooditemService } from './fooditem.service';
import { CreateFoodItemDto } from './dto/create-fooditem.dto';
import { UpdateFooditemDto } from './dto/update-fooditem.dto';

@Controller('fooditem')
export class FooditemController {
  constructor(private readonly fooditemService: FooditemService) {}

  @Post()
  create(@Body() createFooditemDto: CreateFoodItemDto) {
    return this.fooditemService.create(createFooditemDto);
  }

  @Get()
  findAll() {
    return this.fooditemService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.fooditemService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateFooditemDto: UpdateFooditemDto,
  ) {
    return this.fooditemService.update(+id, updateFooditemDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.fooditemService.remove(+id);
  }
}

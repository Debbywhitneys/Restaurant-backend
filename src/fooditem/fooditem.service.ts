import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFoodItemDto } from './dto/create-fooditem.dto';
import { UpdateFooditemDto } from './dto/update-fooditem.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FoodItem } from './entities/fooditem.entity';

@Injectable()
export class FooditemService {
  constructor(
    @InjectRepository(FoodItem)
    private readonly foodItemRepository: Repository<FoodItem>,
  ) {}

  async create(createFooditemDto: CreateFoodItemDto) {
    const entity = this.foodItemRepository.create(createFooditemDto as any);
    return await this.foodItemRepository.save(entity);
  }

  async findAll() {
    return await this.foodItemRepository.find();
  }

  async findOne(id: number) {
    const found = await this.foodItemRepository.findOne({
      where: { food_item_id: id },
    });
    if (!found) throw new NotFoundException('Food item not found');
    return found;
  }

  async update(id: number, updateFooditemDto: UpdateFooditemDto) {
    const pre = await this.foodItemRepository.preload({
      food_item_id: id,
      ...(updateFooditemDto as any),
    });
    if (!pre) throw new NotFoundException('Food item not found');
    return await this.foodItemRepository.save(pre);
  }

  async remove(id: number) {
    const found = await this.foodItemRepository.findOne({
      where: { food_item_id: id },
    });
    if (!found) throw new NotFoundException('Food item not found');
    await this.foodItemRepository.remove(found);
    return { deleted: true };
  }
}

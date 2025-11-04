import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFoodOrderDto } from './dto/create-food-order.dto';
import { UpdateFoodOrderDto } from './dto/update-food-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FoodOrder } from './entities/food-order.entity';

@Injectable()
export class FoodOrderService {
  constructor(
    @InjectRepository(FoodOrder)
    private readonly foodOrderRepository: Repository<FoodOrder>,
  ) {}

  async create(createFoodOrderDto: CreateFoodOrderDto) {
    const entity = this.foodOrderRepository.create(createFoodOrderDto as any);
    return await this.foodOrderRepository.save(entity);
  }

  async findAll() {
    return await this.foodOrderRepository.find();
  }

  async findOne(id: number) {
    const found = await this.foodOrderRepository.findOne({
      where: { food_order_id: id },
    });
    if (!found) throw new NotFoundException('Food order not found');
    return found;
  }

  async update(id: number, updateFoodOrderDto: UpdateFoodOrderDto) {
    const pre = await this.foodOrderRepository.preload({
      food_order_id: id,
      ...(updateFoodOrderDto as any),
    });
    if (!pre) throw new NotFoundException('Food order not found');
    return await this.foodOrderRepository.save(pre);
  }

  async remove(id: number) {
    const found = await this.foodOrderRepository.findOne({
      where: { food_order_id: id },
    });
    if (!found) throw new NotFoundException('Food order not found');
    await this.foodOrderRepository.remove(found);
    return { deleted: true };
  }
}

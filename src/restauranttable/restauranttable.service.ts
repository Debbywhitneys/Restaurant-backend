import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRestaurantTableDto } from './dto/create-restauranttable.dto';
import { UpdateRestauranttableDto } from './dto/update-restauranttable.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RestaurantTable } from './entities/restauranttable.entity';

@Injectable()
export class RestauranttableService {
  constructor(
    @InjectRepository(RestaurantTable)
    private readonly tableRepository: Repository<RestaurantTable>,
  ) {}

  async create(createRestauranttableDto: CreateRestaurantTableDto) {
    const entity = this.tableRepository.create(createRestauranttableDto as any);
    return await this.tableRepository.save(entity);
  }

  async findAll() {
    return await this.tableRepository.find();
  }

  async findOne(id: number) {
    const found = await this.tableRepository.findOne({
      where: { table_id: id },
    });
    if (!found) throw new NotFoundException('Restaurant table not found');
    return found;
  }

  async update(id: number, updateRestauranttableDto: UpdateRestauranttableDto) {
    const pre = await this.tableRepository.preload({
      table_id: id,
      ...(updateRestauranttableDto as any),
    });
    if (!pre) throw new NotFoundException('Restaurant table not found');
    return await this.tableRepository.save(pre);
  }

  async remove(id: number) {
    const found = await this.tableRepository.findOne({
      where: { table_id: id },
    });
    if (!found) throw new NotFoundException('Restaurant table not found');
    await this.tableRepository.remove(found);
    return { deleted: true };
  }
}

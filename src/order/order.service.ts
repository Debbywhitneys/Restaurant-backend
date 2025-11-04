import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
  ) {}

  async create(createOrderDto: CreateOrderDto) {
    const entity = this.orderRepository.create(createOrderDto as any);
    return await this.orderRepository.save(entity);
  }

  async findAll() {
    return await this.orderRepository.find();
  }

  async findOne(id: number) {
    const found = await this.orderRepository.findOne({
      where: { order_id: id },
    });
    if (!found) throw new NotFoundException('Order not found');
    return found;
  }

  async update(id: number, updateOrderDto: UpdateOrderDto) {
    const pre = await this.orderRepository.preload({
      order_id: id,
      ...(updateOrderDto as any),
    });
    if (!pre) throw new NotFoundException('Order not found');
    return await this.orderRepository.save(pre);
  }

  async remove(id: number) {
    const found = await this.orderRepository.findOne({
      where: { order_id: id },
    });
    if (!found) throw new NotFoundException('Order not found');
    await this.orderRepository.remove(found);
    return { deleted: true };
  }
}

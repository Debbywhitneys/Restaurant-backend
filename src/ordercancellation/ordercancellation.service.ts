import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderCancellationDto } from './dto/create-ordercancellation.dto';
import { UpdateOrdercancellationDto } from './dto/update-ordercancellation.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderCancellation } from './entities/ordercancellation.entity';

@Injectable()
export class OrdercancellationService {
  constructor(
    @InjectRepository(OrderCancellation)
    private readonly orderCancellationRepository: Repository<OrderCancellation>,
  ) {}

  async create(createOrdercancellationDto: CreateOrderCancellationDto) {
    const entity = this.orderCancellationRepository.create(
      createOrdercancellationDto as any,
    );
    return await this.orderCancellationRepository.save(entity);
  }

  async findAll() {
    return await this.orderCancellationRepository.find();
  }

  async findOne(id: number) {
    const found = await this.orderCancellationRepository.findOne({
      where: { cancellation_id: id },
    });
    if (!found) throw new NotFoundException('Order cancellation not found');
    return found;
  }

  async update(
    id: number,
    updateOrdercancellationDto: UpdateOrdercancellationDto,
  ) {
    const pre = await this.orderCancellationRepository.preload({
      cancellation_id: id,
      ...(updateOrdercancellationDto as any),
    });
    if (!pre) throw new NotFoundException('Order cancellation not found');
    return await this.orderCancellationRepository.save(pre);
  }

  async remove(id: number) {
    const found = await this.orderCancellationRepository.findOne({
      where: { cancellation_id: id },
    });
    if (!found) throw new NotFoundException('Order cancellation not found');
    await this.orderCancellationRepository.remove(found);
    return { deleted: true };
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepository: Repository<Payment>,
  ) {}

  async create(createPaymentDto: CreatePaymentDto) {
    const entity = this.paymentRepository.create(createPaymentDto as any);
    return await this.paymentRepository.save(entity);
  }

  async findAll() {
    return await this.paymentRepository.find();
  }

  async findOne(id: number) {
    const found = await this.paymentRepository.findOne({
      where: { payment_id: id },
    });
    if (!found) throw new NotFoundException('Payment not found');
    return found;
  }

  async update(id: number, updatePaymentDto: UpdatePaymentDto) {
    const pre = await this.paymentRepository.preload({
      payment_id: id,
      ...(updatePaymentDto as any),
    });
    if (!pre) throw new NotFoundException('Payment not found');
    return await this.paymentRepository.save(pre);
  }

  async remove(id: number) {
    const found = await this.paymentRepository.findOne({
      where: { payment_id: id },
    });
    if (!found) throw new NotFoundException('Payment not found');
    await this.paymentRepository.remove(found);
    return { deleted: true };
  }
}

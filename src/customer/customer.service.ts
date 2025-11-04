import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './entities/customer.entity';

@Injectable()
export class CustomerService {
  constructor(
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async create(createCustomerDto: CreateCustomerDto) {
    const entity = this.customerRepository.create(createCustomerDto as any);
    return await this.customerRepository.save(entity);
  }

  async findAll() {
    return await this.customerRepository.find();
  }

  async findOne(id: number) {
    const found = await this.customerRepository.findOne({
      where: { customer_id: id },
    });
    if (!found) throw new NotFoundException('Customer not found');
    return found;
  }

  async update(id: number, updateCustomerDto: UpdateCustomerDto) {
    const pre = await this.customerRepository.preload({
      customer_id: id,
      ...(updateCustomerDto as any),
    });
    if (!pre) throw new NotFoundException('Customer not found');
    return await this.customerRepository.save(pre);
  }

  async remove(id: number) {
    const found = await this.customerRepository.findOne({
      where: { customer_id: id },
    });
    if (!found) throw new NotFoundException('Customer not found');
    await this.customerRepository.remove(found);
    return { deleted: true };
  }
}

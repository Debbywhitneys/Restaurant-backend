import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTableBookingDto } from './dto/create-table-booking.dto';
import { UpdateTableBookingDto } from './dto/update-table-booking.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TableBooking } from './entities/table-booking.entity';

@Injectable()
export class TableBookingService {
  constructor(
    @InjectRepository(TableBooking)
    private readonly bookingRepository: Repository<TableBooking>,
  ) {}

  async create(createTableBookingDto: CreateTableBookingDto) {
    const entity = this.bookingRepository.create(createTableBookingDto as any);
    return await this.bookingRepository.save(entity);
  }

  async findAll() {
    return await this.bookingRepository.find();
  }

  async findOne(id: number) {
    const found = await this.bookingRepository.findOne({
      where: { booking_id: id },
    });
    if (!found) throw new NotFoundException('Table booking not found');
    return found;
  }

  async update(id: number, updateTableBookingDto: UpdateTableBookingDto) {
    const pre = await this.bookingRepository.preload({
      booking_id: id,
      ...(updateTableBookingDto as any),
    });
    if (!pre) throw new NotFoundException('Table booking not found');
    return await this.bookingRepository.save(pre);
  }

  async remove(id: number) {
    const found = await this.bookingRepository.findOne({
      where: { booking_id: id },
    });
    if (!found) throw new NotFoundException('Table booking not found');
    await this.bookingRepository.remove(found);
    return { deleted: true };
  }
}

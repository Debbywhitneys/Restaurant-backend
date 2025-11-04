import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Staff } from './entities/staff.entity';

@Injectable()
export class StaffService {
  constructor(
    @InjectRepository(Staff)
    private readonly staffRepository: Repository<Staff>,
  ) {}

  async create(createStaffDto: CreateStaffDto) {
    const entity = this.staffRepository.create(createStaffDto as any);
    return await this.staffRepository.save(entity);
  }

  async findAll() {
    return await this.staffRepository.find();
  }

  async findOne(id: number) {
    const found = await this.staffRepository.findOne({
      where: { staff_id: id },
    });
    if (!found) throw new NotFoundException('Staff not found');
    return found;
  }

  async update(id: number, updateStaffDto: UpdateStaffDto) {
    const pre = await this.staffRepository.preload({
      staff_id: id,
      ...(updateStaffDto as any),
    });
    if (!pre) throw new NotFoundException('Staff not found');
    return await this.staffRepository.save(pre);
  }

  async remove(id: number) {
    const found = await this.staffRepository.findOne({
      where: { staff_id: id },
    });
    if (!found) throw new NotFoundException('Staff not found');
    await this.staffRepository.remove(found);
    return { deleted: true };
  }
}

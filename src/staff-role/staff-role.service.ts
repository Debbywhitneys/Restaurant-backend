import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStaffRoleDto } from './dto/create-staff-role.dto';
import { UpdateStaffRoleDto } from './dto/update-staff-role.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StaffRole } from './entities/staff-role.entity';

@Injectable()
export class StaffRoleService {
  constructor(
    @InjectRepository(StaffRole)
    private readonly roleRepository: Repository<StaffRole>,
  ) {}

  async create(createStaffRoleDto: CreateStaffRoleDto) {
    const entity = this.roleRepository.create(createStaffRoleDto as any);
    return await this.roleRepository.save(entity);
  }

  async findAll() {
    return await this.roleRepository.find();
  }

  async findOne(id: number) {
    const found = await this.roleRepository.findOne({ where: { role_id: id } });
    if (!found) throw new NotFoundException('Staff role not found');
    return found;
  }

  async update(id: number, updateStaffRoleDto: UpdateStaffRoleDto) {
    const pre = await this.roleRepository.preload({
      role_id: id,
      ...(updateStaffRoleDto as any),
    });
    if (!pre) throw new NotFoundException('Staff role not found');
    return await this.roleRepository.save(pre);
  }

  async remove(id: number) {
    const found = await this.roleRepository.findOne({ where: { role_id: id } });
    if (!found) throw new NotFoundException('Staff role not found');
    await this.roleRepository.remove(found);
    return { deleted: true };
  }
}

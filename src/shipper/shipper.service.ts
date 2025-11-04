import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateShipperDto } from './dto/create-shipper.dto';
import { UpdateShipperDto } from './dto/update-shipper.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Shipper } from './entities/shipper.entity';

@Injectable()
export class ShipperService {
  constructor(
    @InjectRepository(Shipper)
    private readonly shipperRepository: Repository<Shipper>,
  ) {}

  async create(createShipperDto: CreateShipperDto) {
    const entity = this.shipperRepository.create(createShipperDto as any);
    return await this.shipperRepository.save(entity);
  }

  async findAll() {
    return await this.shipperRepository.find();
  }

  async findOne(id: number) {
    const found = await this.shipperRepository.findOne({
      where: { shipper_id: id },
    });
    if (!found) throw new NotFoundException('Shipper not found');
    return found;
  }

  async update(id: number, updateShipperDto: UpdateShipperDto) {
    const pre = await this.shipperRepository.preload({
      shipper_id: id,
      ...(updateShipperDto as any),
    });
    if (!pre) throw new NotFoundException('Shipper not found');
    return await this.shipperRepository.save(pre);
  }

  async remove(id: number) {
    const found = await this.shipperRepository.findOne({
      where: { shipper_id: id },
    });
    if (!found) throw new NotFoundException('Shipper not found');
    await this.shipperRepository.remove(found);
    return { deleted: true };
  }
}

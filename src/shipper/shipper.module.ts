import { Module } from '@nestjs/common';
import { ShipperService } from './shipper.service';
import { ShipperController } from './shipper.controller';
import { Shipper } from './entities/shipper.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Shipper])],
  controllers: [ShipperController],
  providers: [ShipperService],
})
export class ShipperModule {}

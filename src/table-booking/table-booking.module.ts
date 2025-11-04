import { Module } from '@nestjs/common';
import { TableBookingService } from './table-booking.service';
import { TableBookingController } from './table-booking.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TableBooking } from './entities/table-booking.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TableBooking])],
  controllers: [TableBookingController],
  providers: [TableBookingService],
})
export class TableBookingModule {}

import { Module } from '@nestjs/common';
import { OrdercancellationService } from './ordercancellation.service';
import { OrdercancellationController } from './ordercancellation.controller';
import { OrderCancellation } from './entities/ordercancellation.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([OrderCancellation])],
  controllers: [OrdercancellationController],
  providers: [OrdercancellationService],
})
export class OrdercancellationModule {}

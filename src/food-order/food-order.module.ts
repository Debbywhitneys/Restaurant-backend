import { Module } from '@nestjs/common';
import { FoodOrderService } from './food-order.service';
import { FoodOrderController } from './food-order.controller';
import { FoodOrder } from './entities/food-order.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([FoodOrder])],
  controllers: [FoodOrderController],
  providers: [FoodOrderService],
})
export class FoodOrderModule {}

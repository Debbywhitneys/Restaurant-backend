import { Module } from '@nestjs/common';
import { FooditemService } from './fooditem.service';
import { FooditemController } from './fooditem.controller';
import { FoodItem } from './entities/fooditem.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([FoodItem])],
  controllers: [FooditemController],
  providers: [FooditemService],
})
export class FooditemModule {}

import { Module } from '@nestjs/common';
import { RestauranttableService } from './restauranttable.service';
import { RestauranttableController } from './restauranttable.controller';
import { RestaurantTable } from './entities/restauranttable.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([RestaurantTable])],
  controllers: [RestauranttableController],
  providers: [RestauranttableService],
})
export class RestauranttableModule {}

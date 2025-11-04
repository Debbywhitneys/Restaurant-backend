import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { CustomerModule } from './customer/customer.module';
import { RestauranttableModule } from './restauranttable/restauranttable.module';
import { TableBookingModule } from './table-booking/table-booking.module';
import { PaymentModule } from './payment/payment.module';
import { ShipperModule } from './shipper/shipper.module';
import { OrdercancellationModule } from './ordercancellation/ordercancellation.module';
import { OrderModule } from './order/order.module';
import { CategoryModule } from './category/category.module';
import { FooditemModule } from './fooditem/fooditem.module';
import { FoodOrderModule } from './food-order/food-order.module';
import { StaffModule } from './staff/staff.module';
import { StaffRoleModule } from './staff-role/staff-role.module';
import { databaseConfig } from './database/database.config';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { APP_GUARD } from '@nestjs/core';
import { AccessTokenGuard } from './auth/guards/access-token.guard';
import { RolesGuard } from './auth/guards/roles.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [databaseConfig],
    }),
    DatabaseModule,
    UsersModule,
    CustomerModule,
    RestauranttableModule,
    TableBookingModule,
    PaymentModule,
    ShipperModule,
    OrdercancellationModule,
    OrderModule,
    CategoryModule,
    FooditemModule,
    FoodOrderModule,
    StaffModule,
    StaffRoleModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    { provide: APP_GUARD, useClass: AccessTokenGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule {}

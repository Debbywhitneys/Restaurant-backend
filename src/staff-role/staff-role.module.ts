import { Module } from '@nestjs/common';
import { StaffRoleService } from './staff-role.service';
import { StaffRoleController } from './staff-role.controller';
import { StaffRole } from './entities/staff-role.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([StaffRole])],
  controllers: [StaffRoleController],
  providers: [StaffRoleService],
})
export class StaffRoleModule {}

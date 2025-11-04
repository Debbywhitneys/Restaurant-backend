// src/entities/staff.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { StaffRole } from '../../staff-role/entities/staff-role.entity';
import { Order } from '../../order/entities/order.entity';
import { TableBooking } from '../../table-booking/entities/table-booking.entity';

@Entity('staff')
export class Staff {
  @PrimaryGeneratedColumn()
  staff_id: number;

  @OneToOne(() => User, (user) => user.staff)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ unique: true })
  user_id: number;

  @Column({ length: 50 })
  staff_name: string;

  @Column({ unique: true, length: 20 })
  employee_id: string;

  @ManyToOne(() => StaffRole, (role) => role.staff)
  @JoinColumn({ name: 'role_id' })
  role: StaffRole;

  @Column()
  role_id: number;

  @Column({ type: 'date' })
  hire_date: Date;

  @Column({ type: 'date', nullable: true })
  termination_date: Date;

  @Column({ length: 15, nullable: true })
  emergency_contact: string;

  @Column({
    type: 'simple-enum',
    enum: ['morning', 'evening', 'night'],
    nullable: true,
  })
  shift_preference: string;

  @Column({ default: true })
  is_active: boolean;

  // Relationships
  @OneToMany(() => Order, (order: Order) => order.staff)
  orders: Order[];

  @OneToMany(
    () => TableBooking,
    (booking: TableBooking) => booking.created_by_staff,
  )
  created_bookings: TableBooking[];

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;
}

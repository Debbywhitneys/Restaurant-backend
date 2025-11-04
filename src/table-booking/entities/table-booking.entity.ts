// src/entities/table-booking.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { RestaurantTable } from '../../restauranttable/entities/restauranttable.entity';
import { Customer } from '../../customer/entities/customer.entity';
import { Staff } from '../../staff/entities/staff.entity';

@Entity('table_booking')
export class TableBooking {
  @PrimaryGeneratedColumn()
  booking_id: number;

  @ManyToOne(() => Customer, (customer: Customer) => customer.bookings)
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @Column()
  customer_id: number;

  @ManyToOne(() => RestaurantTable, (table: RestaurantTable) => table.bookings)
  @JoinColumn({ name: 'table_id' })
  table: RestaurantTable;

  @Column()
  table_id: number;

  @Column({ type: 'date' })
  booking_date: Date;

  @Column({ type: 'time' })
  booking_time: string;

  @Column()
  party_size: number;

  @Column({
    type: 'simple-enum',
    enum: ['pending', 'confirmed', 'cancelled', 'completed', 'no-show'],
    default: 'pending',
  })
  status: string;

  @Column('text', { nullable: true })
  special_requests: string;

  @ManyToOne(() => Staff, { nullable: true })
  @JoinColumn({ name: 'created_by' })
  created_by_staff: Staff;

  @Column({ nullable: true })
  created_by: number;

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  updated_at: Date;
}


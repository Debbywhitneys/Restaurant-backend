// src/entities/restaurant-table.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { TableBooking } from '../../table-booking/entities/table-booking.entity';
import { Order } from '../../order/entities/order.entity';

@Entity('restaurant_table')
export class RestaurantTable {
  @PrimaryGeneratedColumn()
  table_id: number;

  @Column({ unique: true, length: 10 })
  table_number: string;

  @Column({ length: 20 })
  location: string;

  @Column()
  capacity: number;

  @Column({ default: true })
  is_available: boolean;

  @Column({ type: 'nvarchar', nullable: true })
  table_features: string;

  // Relationships
  @OneToMany(() => TableBooking, (booking: TableBooking) => booking.table)
  bookings: TableBooking[];

  @OneToMany(() => Order, (order: Order) => order.table)
  orders: Order[];

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;
}


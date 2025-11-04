// src/entities/customer.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Order } from '../../order/entities/order.entity';
import { TableBooking } from '../../table-booking/entities/table-booking.entity';
import { Payment } from '../../payment/entities/payment.entity';

@Entity('customer')
export class Customer {
  @PrimaryGeneratedColumn()
  customer_id: number;

  @OneToOne(() => User, (user) => user.customer)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ length: 50 })
  customer_name: string;

  @Column({ length: 15, nullable: true })
  mobile_no: string;

  @Column({ type: 'date', nullable: true })
  date_of_birth: Date;

  @Column({ default: 0 })
  loyalty_points: number;

  @Column({
    type: 'simple-enum',
    enum: ['cash', 'credit_card', 'debit_card', 'digital_wallet'],
    nullable: true,
  })
  preferred_payment_method: string;

  // Relationships
  @OneToMany(() => Order, (order: Order) => order.customer)
  orders: Order[];

  @OneToMany(() => TableBooking, (booking: TableBooking) => booking.customer)
  bookings: TableBooking[];

  @OneToMany(() => Payment, (payment: Payment) => payment.customer)
  payments: Payment[];

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;
}

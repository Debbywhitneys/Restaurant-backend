// src/entities/order-cancellation.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { Order } from '../../order/entities/order.entity';
import { Staff } from '../../staff/entities/staff.entity';
import { Customer } from '../../customer/entities/customer.entity';

@Entity('order_cancellation')
export class OrderCancellation {
  @PrimaryGeneratedColumn()
  cancellation_id: number;

  @OneToOne(() => Order, (order: Order) => order.cancellation)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @Column({ unique: true })
  order_id: number;

  @Column({
    type: 'simple-enum',
    enum: ['customer', 'staff', 'system', 'kitchen', 'delivery'],
  })
  cancelled_by_type: string;

  @ManyToOne(() => Customer, { nullable: true })
  @JoinColumn({ name: 'cancelled_by_customer' })
  cancelled_by_customer: Customer;

  @ManyToOne(() => Staff, { nullable: true })
  @JoinColumn({ name: 'cancelled_by_staff' })
  cancelled_by_staff: Staff;

  @Column({ nullable: true })
  cancelled_by_customer_id: number;

  @Column({ nullable: true })
  cancelled_by_staff_id: number;

  @Column('text')
  reason: string;

  @Column('decimal', { precision: 10, scale: 2, default: 0.0 })
  refund_amount: number;

  @Column({
    type: 'simple-enum',
    enum: ['pending', 'processed', 'rejected'],
    default: 'pending',
  })
  refund_status: string;

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  cancellation_date: Date;

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;
}

// src/entities/payment.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Order } from '../../order/entities/order.entity';
import { Customer } from '../../customer/entities/customer.entity';
import { Staff } from '../../staff/entities/staff.entity';

@Entity('payment')
export class Payment {
  @PrimaryGeneratedColumn()
  payment_id: number;

  @ManyToOne(() => Order, (order: Order) => order.payments)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @Column()
  order_id: number;

  @ManyToOne(() => Customer, (customer: Customer) => customer.payments)
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @Column()
  customer_id: number;

  @Column('decimal', { precision: 10, scale: 2 })
  amount: number;

  @Column({
    type: 'simple-enum',
    enum: [
      'cash',
      'credit_card',
      'debit_card',
      'digital_wallet',
      'bank_transfer',
    ],
  })
  payment_method: string;

  @Column({
    type: 'simple-enum',
    enum: ['pending', 'completed', 'failed', 'refunded', 'partially_refunded'],
    default: 'pending',
  })
  payment_status: string;

  @Column({ nullable: true })
  transaction_id: string;

  @Column('simple-json', { nullable: true })
  payment_details: Record<string, any>;

  @ManyToOne(() => Staff, { nullable: true })
  @JoinColumn({ name: 'processed_by' })
  processed_by_staff: Staff;

  @Column({ nullable: true })
  processed_by: number;

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  payment_date: Date;

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;
}


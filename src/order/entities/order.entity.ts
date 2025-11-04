// src/entities/order.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Customer } from '../../customer/entities/customer.entity';
import { Staff } from '../../staff/entities/staff.entity';
import { RestaurantTable } from '../../restauranttable/entities/restauranttable.entity';
import { Shipper } from '../../shipper/entities/shipper.entity';
import { FoodOrder } from '../../food-order/entities/food-order.entity';
import { Payment } from '../../payment/entities/payment.entity';
import { OrderCancellation } from '../../ordercancellation/entities/ordercancellation.entity';

@Entity('order')
export class Order {
  @PrimaryGeneratedColumn()
  order_id: number;

  @ManyToOne(() => Customer, (customer) => customer.orders)
  @JoinColumn({ name: 'customer_id' })
  customer: Customer;

  @Column()
  customer_id: number;

  @ManyToOne(() => Staff, (staff) => staff.orders)
  @JoinColumn({ name: 'staff_id' })
  staff: Staff;

  @Column()
  staff_id: number;

  @ManyToOne(() => RestaurantTable, (table: RestaurantTable) => table.orders, {
    nullable: true,
  })
  @JoinColumn({ name: 'table_id' })
  table: RestaurantTable;

  @Column({ nullable: true })
  table_id: number;

  @ManyToOne(() => Shipper, { nullable: true })
  @JoinColumn({ name: 'shipper_id' })
  shipper: Shipper;

  @Column({ nullable: true })
  shipper_id: number;

  @Column({
    type: 'simple-enum',
    enum: ['dine-in', 'delivery', 'takeaway'],
  })
  order_type: string;

  @Column({
    type: 'simple-enum',
    enum: [
      'pending',
      'confirmed',
      'preparing',
      'ready',
      'delivered',
      'completed',
      'cancelled',
    ],
    default: 'pending',
  })
  status: string;

  @Column('decimal', { precision: 10, scale: 2, default: 0.0 })
  total_amount: number;

  @Column('text', { nullable: true })
  special_instructions: string;

  // Relationships
  @OneToMany(() => FoodOrder, (foodOrder: FoodOrder) => foodOrder.order)
  food_orders: FoodOrder[];

  @OneToOne(
    () => OrderCancellation,
    (cancellation: OrderCancellation) => cancellation.order,
    { nullable: true },
  )
  cancellation: OrderCancellation;

  @OneToMany(() => Payment, (payment: Payment) => payment.order)
  payments: Payment[];

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  order_date: Date;

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  updated_at: Date;
}
 
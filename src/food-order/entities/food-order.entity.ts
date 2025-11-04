// src/entities/food-order.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Order } from '../../order/entities/order.entity';
import { FoodItem } from '../../fooditem/entities/fooditem.entity';
import { Staff } from '../../staff/entities/staff.entity';

@Entity('food_order')
export class FoodOrder {
  @PrimaryGeneratedColumn()
  food_order_id: number;

  @ManyToOne(() => Order, (order) => order.food_orders)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @Column()
  order_id: number;

  @ManyToOne(() => FoodItem, (foodItem) => foodItem.food_orders)
  @JoinColumn({ name: 'food_item_id' })
  food_item: FoodItem;

  @Column()
  food_item_id: number;

  @Column()
  quantity: number;

  @Column('decimal', { precision: 10, scale: 2 })
  unit_price: number;

  @Column('decimal', { precision: 10, scale: 2 })
  line_total: number;

  @Column('text', { nullable: true })
  special_instructions: string;

  @Column({
    type: 'simple-enum',
    enum: ['ordered', 'preparing', 'ready', 'served'],
    default: 'ordered',
  })
  status: string;

  @ManyToOne(() => Staff, { nullable: true })
  @JoinColumn({ name: 'prepared_by' })
  prepared_by_staff: Staff;

  @Column({ nullable: true })
  prepared_by: number;

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;
}

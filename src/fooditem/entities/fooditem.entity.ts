// src/entities/food-item.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Category } from '../../category/entities/category.entity';
import { FoodOrder } from '../../food-order/entities/food-order.entity';

@Entity('food_item')
export class FoodItem {
  @PrimaryGeneratedColumn()
  food_item_id: number;

  @Column({ length: 100 })
  food_name: string;

  @Column('text', { nullable: true })
  description: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({ default: true })
  is_available: boolean;

  @Column({ nullable: true })
  preparation_time: number;

  @Column({ length: 255, nullable: true })
  image_url: string;

  @Column({ default: 0 })
  spice_level: number;

  @Column('simple-array', { nullable: true })
  allergens: string[];

  @ManyToOne(() => Category, (category) => category.food_items)
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @Column()
  category_id: number;

  // Relationships
  @OneToMany(() => FoodOrder, (foodOrder: FoodOrder) => foodOrder.food_item)
  food_orders: FoodOrder[];

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  updated_at: Date;
}


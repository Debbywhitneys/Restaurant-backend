// src/entities/category.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { FoodItem } from '../../fooditem/entities/fooditem.entity';

@Entity('category')
export class Category {
  @PrimaryGeneratedColumn()
  category_id: number;

  @Column({ unique: true, length: 50 })
  category_name: string;

  @Column({ length: 255, nullable: true })
  description: string;

  // Relationships
  @OneToMany(() => FoodItem, (foodItem: FoodItem) => foodItem.category)
  food_items: FoodItem[];

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;
}

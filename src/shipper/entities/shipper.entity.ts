// src/entities/shipper.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Order } from '../../order/entities/order.entity';

@Entity('shipper')
export class Shipper {
  @PrimaryGeneratedColumn()
  shipper_id: number;

  @Column({ length: 50 })
  company_name: string;

  @Column({ length: 15, nullable: true })
  mobile_no: string;

  @Column({ length: 100, nullable: true })
  email: string;

  @Column({ default: true })
  is_active: boolean;

  @Column({ type: 'nvarchar', nullable: true })
  delivery_zones: string;

  // Relationships
  @OneToMany(() => Order, (order: Order) => order.shipper)
  orders: Order[];

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;
  
}

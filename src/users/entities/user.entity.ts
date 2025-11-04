// src/entities/user.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Customer } from '../../customer/entities/customer.entity';
import { Staff } from '../../staff/entities/staff.entity';

export enum UserType {
  CUSTOMER = 'customer',
  STAFF = 'staff',
  ADMIN = 'admin',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  user_id: number;

  @Column({ unique: true, length: 50 })
  username: string;

  @Column({ unique: true, length: 100 })
  email: string;

  @Column({ length: 255 })
  password_hash: string;

  @Column({
    type: 'simple-enum',
    enum: UserType,
  })
  user_type: UserType;

  @Column({ default: true })
  is_active: boolean;

  @Column({ length: 255, nullable: true })
  refresh_token_hash: string;

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;

  @Column({ type: 'datetime2', nullable: true })
  last_login: Date;

  // Relationships
  @OneToOne(() => Customer, (customer: Customer) => customer.user)
  customer: Customer;

  @OneToOne(() => Staff, (staff: Staff) => staff.user)
  staff: Staff;
}

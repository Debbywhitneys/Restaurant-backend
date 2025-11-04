// src/entities/staff-role.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Staff } from '../../staff/entities/staff.entity';

@Entity('staff_role')
export class StaffRole {
  @PrimaryGeneratedColumn()
  role_id: number;

  @Column({ unique: true, length: 50 })
  role_name: string;

  @Column({ length: 255, nullable: true })
  description: string;

  @Column({ type: 'nvarchar', length: 'max', nullable: true })
  permissions: string;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  base_salary: number;

  @Column({ default: false })
  is_management: boolean;

  // Relationships
  @OneToMany(() => Staff, (staff: Staff) => staff.role)
  staff: Staff[];

  @Column({ type: 'datetime2', default: () => 'GETDATE()' })
  created_at: Date;
}

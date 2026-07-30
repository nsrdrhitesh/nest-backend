import { Entity, Column, OneToMany } from 'typeorm';
import { Caste } from './caste.entity';

@Entity('tbl_religions')
export class Religion {
  @Column({ type: 'bigint', unsigned: true, primary: true, generated: 'increment' })
  id: number;

  @Column({ length: 100, unique: true })
  name: string;

  @Column({ length: 10, unique: true })
  code: string;

  @Column({ name: 'display_order', type: 'smallint', unsigned: true, default: 0 })
  displayOrder: number;

  @Column({ name: 'is_active', type: 'tinyint', default: 1 })
  isActive: number;

  @Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;

  @OneToMany(() => Caste, caste => caste.religion)
  castes: Caste[];
}

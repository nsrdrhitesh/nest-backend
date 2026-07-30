import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Religion } from './religion.entity';

@Entity('tbl_cast')
export class Caste {
  @Column({ type: 'bigint', unsigned: true, primary: true, generated: 'increment' })
  id: number;

  @Column({ name: 'religion_id', type: 'bigint', unsigned: true })
  religionId: number;

  @Column({ length: 100 })
  name: string;

  @Column({ length: 20 })
  code: string;

  @Column({ name: 'hierarchy_level', type: 'tinyint', unsigned: true, default: 1 })
  hierarchyLevel: number;

  @Column({ name: 'parent_id', type: 'bigint', unsigned: true, nullable: true })
  parentId: number | null;

  @Column({ name: 'display_order', type: 'smallint', unsigned: true, default: 0 })
  displayOrder: number;

  @Column({ name: 'is_active', type: 'tinyint', default: 1 })
  isActive: number;

  @Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;

  @ManyToOne(() => Religion)
  @JoinColumn({ name: 'religion_id' })
  religion: Religion;

  @ManyToOne(() => Caste, { nullable: true })
  @JoinColumn({ name: 'parent_id' })
  parent: Caste;
}
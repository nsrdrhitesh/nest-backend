import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('tbl_wealth_range')
export class WealthRange {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'bigint' })
  min_net_worth!: string; // use string for bigint to avoid JS precision issues

  @Column({ type: 'bigint' })
  max_net_worth!: string; // use string for bigint to avoid JS precision issues

  @Column({ type: 'varchar', length: 20 })
  name!: string;

  @CreateDateColumn({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  created_at!: Date;
}
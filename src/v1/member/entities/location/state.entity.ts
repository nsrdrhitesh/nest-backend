// state.entity.ts
import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Country } from './country.entity';   // ← must import Country

@Entity({ name: 'tbl_state' })
export class State {
  @PrimaryColumn({ name: 'state_id', type: 'int' })
  stateId: number;

  @Column({ name: 'name', type: 'varchar', length: 512, nullable: true })
  name: string | null;

  @Column({ name: 'name_hi', type: 'varchar', length: 512, nullable: true })
  nameHi: string | null;

  @Column({ name: 'name_mr', type: 'varchar', length: 512, nullable: true })
  nameMr: string | null;

  @Column({ name: 'isDelete', type: 'varchar', length: 512, nullable: true })
  isDelete: string | null;

  @Column({ name: 'country_id', type: 'int', nullable: true })
  countryId: number | null;

  @ManyToOne(() => Country, (country) => country.states, {
    nullable: true,
    onDelete: 'SET NULL',   // or 'CASCADE' / 'RESTRICT'
  })
  @JoinColumn({ name: 'country_id' })
  country: Country | null;
}
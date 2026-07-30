// country.entity.ts
import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { State } from './state.entity';   // ← must import State

@Entity({ name: 'tbl_country' })
export class Country {
  @PrimaryColumn({ name: 'country_id', type: 'int' })
  countryId!: number;

  @Column({ name: 'sortname', type: 'varchar', length: 3 })
  sortname!: string;

  @Column({ name: 'name_mr', type: 'varchar', length: 255 })
  nameMr!: string;

  @Column({ name: 'name_hi', type: 'varchar', length: 255 })
  nameHi!: string;

  @Column({ name: 'name', type: 'varchar', length: 150 })
  name!: string;

  @Column({ name: 'phonecode', type: 'int' })
  phonecode!: number;

  @Column({ name: 'short_order', type: 'int', width: 3, default: 0 })
  shortOrder!: number;

  // ────────────────────────────────────────────────
  //  Add this → the inverse side of the relation
  // ────────────────────────────────────────────────
  @OneToMany(() => State, (state) => state.country)
  states!: State[];
}
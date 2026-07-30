import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tbl_have_childs')
export class HaveChilds {
  
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  name!: string;

}
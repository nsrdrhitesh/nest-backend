import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('tbl_member_lifestyle')
export class MemberLifestyle {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'member_id', type: 'int' })
  memberId!: number;

  @Column({ name: 'dietary_habit_id', type: 'int', nullable: true })
  dietaryHabitId!: number;

  @Column({ name: 'smoking_habit_id', type: 'int', nullable: true })
  smokingHabitId!: number;

  @Column({ name: 'drinking_habit_id', type: 'int', nullable: true })
  drinkingHabitId!: number;

  @Column({ name: 'mother_tongue_id', type: 'int', nullable: true })
  motherTongueId!: number;

  @Column({ name: 'languages_known_ids', type: 'json', nullable: true })
  languagesKnownIds!: number[];

  @Column({ name: 'hobbies_ids', type: 'json', nullable: true })
  hobbiesIds!: number[];

  @Column({ name: 'interests_ids', type: 'json', nullable: true })
  interestsIds!: number[];

  @Column({ name: 'dress_style_ids', type: 'json', nullable: true })
  dressStyleIds!: number[];

  @Column({ name: 'sports_ids', type: 'json', nullable: true })
  sportsIds!: number[];

  @Column({ name: 'favourite_music_ids', type: 'json', nullable: true })
  favouriteMusicIds!: number[];

  @Column({ name: 'favourite_food_ids', type: 'json', nullable: true })
  favouriteFoodIds!: number[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}
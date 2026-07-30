import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  Unique,
} from 'typeorm';

@Entity('tbl_member_privacy_settings')
@Unique('uk_platform_member', ['memberId'])
export class MemberPrivacySetting {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

//   @Column({ name: 'platform_id', type: 'int', unsigned: true })
//   @Index()
//   platformId!: number;

  @Column({ name: 'member_id', type: 'bigint', unsigned: true })
  @Index()
  memberId!: number;

  @Column({
    name: 'album_privacy',
    type: 'tinyint',
    width: 1,
    default: 1,
    comment: '1=Visible to All, 2=Only to Paid Matches, 3=Only to Interest Sent/Accepted',
  })
  albumPrivacy!: number;

  @Column({
    name: 'profile_visibility',
    type: 'tinyint',
    width: 1,
    default: 1,
    comment: '1=Show to All, 2=Hide From All, 3=Only to Matches That Fit My Criteria',
  })
  profileVisibility!: number;

  @Column({
    name: 'profile_picture_visibility',
    type: 'tinyint',
    width: 1,
    default: 1,
    comment: '1=Visible to All, 2=Hide From All, 3=Only to Matches That Fit My Criteria',
  })
  profilePictureVisibility!: number;

  @Column({
    name: 'contact_number_visibility',
    type: 'tinyint',
    width: 1,
    default: 1,
    comment: '1=Visible to All, 2=Hide From All, 3=Only to Interest Sent/Accepted',
  })
  contactNumberVisibility!: number;

  @Column({
    name: 'which_contact_number_visibility',
    type: 'tinyint',
    width: 1,
    default: 1,
    comment: '1=Only my contact form, 2=Only my parent contact form, 3=Show both',
  })
  whichContactNumberVisibility!: number;

  @Column({
    name: 'video_call_setting',
    type: 'tinyint',
    width: 1,
    default: 1,
    comment: '1=Only from accepted interest, 2=Allow all matches, 3=Don\'t allow video calls',
  })
  videoCallSetting!: number;

  @Column({
    name: 'show_in_search_results',
    type: 'tinyint',
    width: 1,
    default: 1,
    comment: '1=Yes, 0=No',
  })
  showInSearchResults!: number;

  @Column({
    name: 'show_online_status',
    type: 'tinyint',
    width: 1,
    default: 1,
    comment: '1=Yes, 0=No',
  })
  showOnlineStatus!: number;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;
}
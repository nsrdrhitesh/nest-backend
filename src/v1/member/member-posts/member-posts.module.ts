import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemberPostsService } from './member-posts.service';
import { MemberPostsController } from './member-posts.controller';
import { Platform } from '../entities/platform.entity';
import { Gender } from '../entities/personal/gender.entity';
import { OnBehalf } from '../entities/member/on-behalf.entity';
import { InquiryMember } from '../entities/member/inquiry-member.entity';
import { Member } from '../entities/member/member.entity';
import { MemberReligionProfile } from '../entities/member/member-religion-profile.entity';
import { MemberPersonalBasic } from '../entities/member/member-personal-basic.entity';
import { MemberEducationProfession } from '../entities/member/member-education-profession.entity';
import { MemberResidence } from '../entities/member/member-residence.entity';
import { MemberPartnerPreference } from '../entities/member/member-partner-preference.entity';
import { MemberPhoto } from '../entities/member/member-photo.entity';
import { MemberAboutUs } from '../entities/member/member-about-us.entity';
import { MemberPrivacySetting } from '../entities/member/member-privacy-setting.entity';
import { MemberLifestyle } from '../entities/member/member-lifestyle.entity';
import { MemberReligionDetail } from '../entities/member/member-religion-detail.entity';
import { MemberFamilyDetail } from '../entities/member/member-family-detail.entity';
import { DeviceTypeFieldConfig } from '../entities/member/device-type-field-config.entity';

@Module({
  imports: [TypeOrmModule.forFeature([
    Platform, Gender, OnBehalf, InquiryMember, Member, MemberResidence, MemberPhoto, MemberAboutUs, 
    MemberReligionProfile, MemberPersonalBasic, MemberEducationProfession, MemberPartnerPreference,
    MemberPrivacySetting, MemberLifestyle, MemberReligionDetail, MemberFamilyDetail, 
    DeviceTypeFieldConfig, 
  ])],
  controllers: [MemberPostsController],
  providers: [MemberPostsService],
  exports: [MemberPostsService],
})
export class MemberPostsModule {}
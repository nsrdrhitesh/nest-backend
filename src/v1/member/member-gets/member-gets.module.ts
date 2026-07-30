import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemberGetsService } from './member-gets.service';
import { MemberGetsController } from './member-gets.controller';
import { Platform } from '../entities/platform.entity';
import { Gender } from '../entities/personal/gender.entity';
import { OnBehalf } from '../entities/member/on-behalf.entity';
import { Religion } from '../entities/religion/religion.entity';
import { Caste } from '../entities/religion/caste.entity';
import { Language } from '../entities/personal/language.entity';
import { Height } from '../entities/personal/height.entity';
import { BloodGroup } from '../entities/personal/blood-group.entity';
import { MaritalStatus } from '../entities/personal/marital-status.entity';
import { City } from '../entities/location/city.entity';
import { HaveChilds } from '../entities/family/have-childs.entity';
import { NoOfChild } from '../entities/family/no-of-child.entity';
import { EducationGroup } from '../entities/education/education_group.entity';
import { Education } from '../entities/education/education.entity';
import { Specialization } from '../entities/specialization/specialization.entity';
import { SpecializationGroup } from '../entities/specialization/specialization_group.entity';
import { WorkMode } from '../entities/career/work_mode.entity';
import { Wealth } from '../entities/career/wealth.entity';
import { OccupationGroup } from '../entities/career/occupation_group.entity';
import { Occupation } from '../entities/career/occupation.entity';
import { EmploymentType } from '../entities/career/employment_type.entity';
import { BusinessType } from '../entities/career/business_type.entity';
import { AnnualIncome } from '../entities/career/annual_income.entity';
import { AnnualIncomeRange } from '../entities/career/annual_income_range.entity';
import { Country } from '../entities/location/country.entity';
import { State } from '../entities/location/state.entity';
import { VisaType } from '../entities/location/visa-type.entity';
import { VisaStatus } from '../entities/location/visa-status.entity';
import { MemberPhoto } from '../entities/member/member-photo.entity';
import { MemberPartnerPreference } from '../entities/member/member-partner-preference.entity';
import { MemberResidence } from '../entities/member/member-residence.entity';
import { MemberEducationProfession } from '../entities/member/member-education-profession.entity';
import { MemberPersonalBasic } from '../entities/member/member-personal-basic.entity';
import { MemberReligionProfile } from '../entities/member/member-religion-profile.entity';
import { Member } from '../entities/member/member.entity';
import { InquiryMember } from '../entities/member/inquiry-member.entity';
import { WealthRange } from '../entities/career/wealth_range.entity';
import { MemberAboutUs } from '../entities/member/member-about-us.entity';
import { Complexion } from '../entities/personal/complexion.entity';
import { Weight } from '../entities/personal/weight.entity';
import { Manglik } from '../entities/spiritual/manglik.entity';
import { Nakshtra } from '../entities/spiritual/nakshtra.entity';
import { Gan } from '../entities/spiritual/gan.entity';
import { Charan } from '../entities/spiritual/charan.entity';
import { Nadi } from '../entities/spiritual/nadi.entity';
import { Ras } from '../entities/spiritual/ras.entity';
import { Gotra } from '../entities/spiritual/gotra.entity';
import { FamilyStatus } from '../entities/family/family-status.entity';
import { FamilyAssets } from '../entities/family/family-assets.entity';
import { FamilyType } from '../entities/family/family-type.entity';
import { LivingWithParents } from '../entities/family/living-with-parents.entity';
import { SmokingHabits } from '../entities/life-style/smoking-habits.entity';
import { DietaryHabits } from '../entities/life-style/dietary-habits.entity';
import { DrinkingHabits } from '../entities/life-style/drinking-habits.entity';
import { Interests } from '../entities/life-style/interest.entity';
import { FavouriteFood } from '../entities/life-style/favourite-food.entity';
import { Sports } from '../entities/life-style/sports.entity';
import { Music } from '../entities/life-style/music.entity';
import { Hobbies } from '../entities/life-style/hobbies.entity';
import { DressStyle } from '../entities/life-style/dress-style.entity';
import { MemberPrivacySetting } from '../entities/member/member-privacy-setting.entity';
import { MemberLifestyle } from '../entities/member/member-lifestyle.entity';
import { MemberReligionDetail } from '../entities/member/member-religion-detail.entity';
import { MemberFamilyDetail } from '../entities/member/member-family-detail.entity';
import { MemberAdminAction } from '../field-forms/entities/member-admin-action.entity';

import { Plan } from '../../plans/entities/plan.entity';
import { PlanFeature } from '../../plans/entities/plan-feature.entity';
import { Duration } from '../../plans/entities/duration.entity';
import { PlanOffer } from '../../plans/entities/plan-offer.entity';
import { OfferCondition } from '../../plans/entities/offer-condition.entity';

@Module({
  imports: [TypeOrmModule.forFeature([
    Platform, Gender, OnBehalf, Religion, Caste, EducationGroup, Education, Wealth, WealthRange,
    Language, Height, BloodGroup, MaritalStatus, City, HaveChilds, NoOfChild, MemberPartnerPreference,
    Specialization, SpecializationGroup, WorkMode, OccupationGroup, Occupation, VisaType, VisaStatus,
    EmploymentType, BusinessType, AnnualIncome, AnnualIncomeRange, Country, State, MemberResidence, 
    MemberPhoto, MemberEducationProfession, MemberPersonalBasic, MemberReligionProfile, Member, InquiryMember,
    MemberAboutUs, Complexion, Weight, Manglik, Nakshtra, Gan, Charan, Nadi, Ras, Gotra, FamilyStatus, 
    FamilyAssets, FamilyType, LivingWithParents, SmokingHabits, DietaryHabits, DrinkingHabits, Interests,
    FavouriteFood, Sports, Music, Hobbies, DressStyle, MemberPrivacySetting, MemberLifestyle,
    MemberReligionDetail, MemberFamilyDetail, MemberAdminAction, Plan, PlanFeature, Duration, 
    PlanOffer, OfferCondition
  ])],
  controllers: [MemberGetsController],
  providers: [MemberGetsService],
  exports: [MemberGetsService],
})
export class MemberGetsModule {}
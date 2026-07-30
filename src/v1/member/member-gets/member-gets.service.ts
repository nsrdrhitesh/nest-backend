import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { MemberGetsQueryDto } from '../dto/member-gets-query.dto';
import { CasteResponseDto } from '../dto/caste-response.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
// import { Platform } from '../entities/platform.entity';
import { Platform } from '../../platforms/entities/platform.entity';
import { OnBehalf } from '../entities/member/on-behalf.entity';
import { Religion } from '../entities/religion/religion.entity';
import { Caste } from '../entities/religion/caste.entity';
import { Gender } from '../entities/personal/gender.entity';
import { Language } from '../entities/personal/language.entity';
import { Height } from '../entities/personal/height.entity';
import { BloodGroup } from '../entities/personal/blood-group.entity';
import { MaritalStatus } from '../entities/personal/marital-status.entity';
import { HaveChilds } from '../entities/family/have-childs.entity';
import { NoOfChild } from '../entities/family/no-of-child.entity';
import { City } from '../entities/location/city.entity';
import { Education } from '../entities/education/education.entity';
import { Specialization } from '../entities/specialization/specialization.entity';
import { WorkMode } from '../entities/career/work_mode.entity';
import { Occupation } from '../entities/career/occupation.entity';
import { EmploymentType } from '../entities/career/employment_type.entity';
import { BusinessType } from '../entities/career/business_type.entity';
import { AnnualIncome } from '../entities/career/annual_income.entity';
import { AnnualIncomeRange } from '../entities/career/annual_income_range.entity';
// import { AnnualIncomeMax } from '../entities/career/annual_income_max.entity';
import { Wealth } from '../entities/career/wealth.entity';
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
import { MemberAboutUs } from '../entities/member/member-about-us.entity';
import { Member } from '../entities/member/member.entity';
import { InquiryMember } from '../entities/member/inquiry-member.entity';
import { MemberQueryDto } from '../dto/member-query.dto';
import { WealthRange } from '../entities/career/wealth_range.entity';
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
import { PlanResponse, OfferResponse } from '../dto/plan-response.dto';

@Injectable()
export class MemberGetsService {
  constructor(
    @InjectRepository(Platform)
    private readonly platformRepository: Repository<Platform>,
    @InjectRepository(WealthRange)
    private readonly wealthRangeRepository: Repository<WealthRange>,
    @InjectRepository(Gender)
    private readonly genderRepository: Repository<Gender>,
    @InjectRepository(Education)
    private readonly educationRepository: Repository<Education>,
    @InjectRepository(OnBehalf)
    private readonly onBehalfRepository: Repository<OnBehalf>,
    @InjectRepository(Language)
    private readonly languageRepository: Repository<Language>,
    @InjectRepository(Height)
    private readonly heightRepository: Repository<Height>,
    @InjectRepository(BloodGroup)
    private readonly bloodGroupRepository: Repository<BloodGroup>,
    @InjectRepository(MaritalStatus)
    private readonly maritalStatusRepository: Repository<MaritalStatus>,
    @InjectRepository(HaveChilds)
    private readonly haveChildsRepository: Repository<HaveChilds>,
    @InjectRepository(Country)
    private countryRepository: Repository<Country>,
    @InjectRepository(State)
    private stateRepository: Repository<State>,
    @InjectRepository(City)
    private readonly cityRepository: Repository<City>,
    @InjectRepository(VisaType)
    private readonly VisaTypeRepository: Repository<VisaType>,
    @InjectRepository(VisaStatus)
    private readonly VisaStatusRepository: Repository<VisaStatus>,
    @InjectRepository(Religion)
    private readonly religionRepository: Repository<Religion>,
    @InjectRepository(Caste)
    private readonly casteRepository: Repository<Caste>,
    @InjectRepository(Specialization)
    private readonly specializationRepository: Repository<Specialization>,
    @InjectRepository(NoOfChild)
    private readonly noOfChildRepository: Repository<NoOfChild>,
    @InjectRepository(WorkMode)
    private readonly workModeRepository: Repository<WorkMode>,
    @InjectRepository(Occupation)
    private readonly occupationRepository: Repository<Occupation>,
    @InjectRepository(EmploymentType)
    private readonly employmentTypeRepository: Repository<EmploymentType>,
    @InjectRepository(BusinessType)
    private readonly businessTypeRepository: Repository<BusinessType>,
    @InjectRepository(AnnualIncome)
    private readonly annualIncomeRepository: Repository<AnnualIncome>,
    @InjectRepository(AnnualIncomeRange)
    private readonly annualIncomeRangeRepository: Repository<AnnualIncomeRange>,
    @InjectRepository(MemberPhoto)
    private readonly memberPhotoRepository: Repository<MemberPhoto>,
    @InjectRepository(MemberPartnerPreference)
    private readonly memberMemberPartnerPreference: Repository<MemberPartnerPreference>,
    @InjectRepository(MemberResidence)
    private readonly memberResidenceRepository: Repository<MemberResidence>,
    @InjectRepository(MemberEducationProfession)
    private readonly memberEducationProfessionRepository: Repository<MemberEducationProfession>,
    @InjectRepository(MemberPersonalBasic)
    private readonly memberPersonalBasicRepository: Repository<MemberPersonalBasic>,
    @InjectRepository(MemberReligionProfile)
    private readonly memberReligionRepository: Repository<MemberReligionProfile>,
    @InjectRepository(Member)
    private readonly memberRepository: Repository<Member>,
    @InjectRepository(MemberAboutUs)
    private readonly memberAboutUsRepository: Repository<MemberAboutUs>,
    @InjectRepository(Wealth)
    private readonly wealthRepository: Repository<Wealth>,
    @InjectRepository(Weight)
    private readonly WeightRepository: Repository<Weight>,
    @InjectRepository(Complexion)
    private readonly complexionRepository: Repository<Complexion>,
    @InjectRepository(Manglik)
    private readonly manglikRepository: Repository<Manglik>,
    @InjectRepository(InquiryMember)
    private readonly memberInquiryRepository: Repository<InquiryMember>,
    @InjectRepository(Nakshtra)
    private readonly nakshtraRepository: Repository<Nakshtra>,
    @InjectRepository(Gan)
    private readonly ganRepository: Repository<Gan>,
    @InjectRepository(Charan)
    private readonly charanRepository: Repository<Charan>,
    @InjectRepository(Nadi)
    private readonly nadiRepository: Repository<Nadi>,
    @InjectRepository(Ras)
    private readonly rasRepository: Repository<Ras>,
    @InjectRepository(Gotra)
    private readonly gotraRepository: Repository<Gotra>,
    @InjectRepository(FamilyStatus)
    private readonly familyStatusRepository: Repository<FamilyStatus>,
    @InjectRepository(FamilyAssets)
    private readonly familyAssetsRepository: Repository<FamilyAssets>,
    @InjectRepository(FamilyType)
    private readonly familyTypeRepository: Repository<FamilyType>,
    @InjectRepository(LivingWithParents)
    private readonly livingWithParentsRepository: Repository<LivingWithParents>,
    @InjectRepository(SmokingHabits)
    private readonly smokingHabitsRepository: Repository<SmokingHabits>,
    @InjectRepository(DietaryHabits)
    private readonly dietaryHabitsRepository: Repository<DietaryHabits>,
    @InjectRepository(DrinkingHabits)
    private readonly drinkingHabitsRepository: Repository<DrinkingHabits>,
    @InjectRepository(Interests)
    private readonly interestsRepository: Repository<Interests>,
    @InjectRepository(FavouriteFood)
    private readonly favouriteFoodRepository: Repository<FavouriteFood>,
    @InjectRepository(Sports)
    private readonly sportsRepository: Repository<Sports>,
    @InjectRepository(Music)
    private readonly musicRepository: Repository<Music>,
    @InjectRepository(Hobbies)
    private readonly hobbiesRepository: Repository<Hobbies>,
    @InjectRepository(DressStyle)
    private readonly dressStyleRepository: Repository<DressStyle>,
    @InjectRepository(MemberPrivacySetting)
    private readonly privacyRepo: Repository<MemberPrivacySetting>,
    @InjectRepository(MemberLifestyle)
    private readonly memberLifestyleRepository: Repository<MemberLifestyle>,
    @InjectRepository(MemberReligionDetail)
    private readonly memberReligionDetailRepository: Repository<MemberReligionDetail>,
    @InjectRepository(MemberFamilyDetail)
    private readonly familyDetailRepo: Repository<MemberFamilyDetail>,
    @InjectRepository(MemberAdminAction)
    private readonly MemberAdminActionRepository: Repository<MemberAdminAction>,
    @InjectRepository(Plan)
    private readonly planRepo: Repository<Plan>,
    @InjectRepository(PlanFeature)
    private readonly featureRepo: Repository<PlanFeature>,
    @InjectRepository(Duration)
    private readonly durationRepo: Repository<Duration>,
    @InjectRepository(PlanOffer)
    private readonly offerRepo: Repository<PlanOffer>,
    @InjectRepository(OfferCondition)
    private readonly conditionRepo: Repository<OfferCondition>,
  ) {}

  async findAll(
    query: MemberQueryDto,
  ): Promise<PaginatedResponse<Member>> {
    const {
      page = 1,
      limit = 10,
      search,
      sortBy = 'created_at',
      sortOrder = 'DESC',
    } = query;

    const skip = (page - 1) * limit;

    const qb = this.memberRepository.createQueryBuilder('member');

    // Search by relevant fields
    if (search) {
      qb.andWhere(
        `(member.first_name LIKE :search 
          OR member.last_name LIKE :search 
          OR member.email LIKE :search 
          OR member.mobile_no LIKE :search)`,
        { search: `%${search}%` },
      );
    }

    // Count BEFORE pagination
    const total = await qb.getCount();

    // Apply sorting + pagination
    const data = await qb
      .orderBy(`member.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .skip(skip)
      .take(limit)
      .getMany();

    const totalPages = Math.ceil(total / limit);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async getAllGender(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Gender>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.genderRepository.createQueryBuilder('tbl_gender');
    if (search) {
      qb.andWhere(
        '(tbl_gender.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      .orderBy(`tbl_gender.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getMemberDetails(memberId: number): Promise<any> {
    // Step 1: Fetch main records in parallel
    const [
      residence,
      educationProfession,
      member,
      memberReligion,
      memberPersonalBasic,
      partnerPreference,
      memberAboutUs,
      privacySettings,
      memberLifestyle,
      memberReligionDetail,
      memberFamilyDetail,
      memberAdminAction,
    ] = await Promise.all([
      this.memberResidenceRepository.findOne({ where: { memberId } }),
      this.memberEducationProfessionRepository.findOne({ where: { memberId: memberId.toString() } }),
      this.memberRepository.findOne({ where: { id: memberId } }),
      this.memberReligionRepository.findOne({ where: { member_id: memberId } }),
      this.memberPersonalBasicRepository.findOne({ where: { memberId } }),
      this.memberMemberPartnerPreference.findOne({ where: { memberId } }),
      this.memberAboutUsRepository.findOne({ where: { memberId } }),
      this.privacyRepo.findOne({ where: { memberId } }),
      this.memberLifestyleRepository.findOne({ where: { memberId } }),
      this.memberReligionDetailRepository.findOne({ where: { memberId } }),
      this.familyDetailRepo.findOne({ where: { memberId } }),
      this.MemberAdminActionRepository.findOne({ where: { member_id: memberId } }),
    ]);
  
    // If member doesn't exist, create default admin action record
    let adminAction = memberAdminAction;
    if (!adminAction && member) {
      adminAction = await this.MemberAdminActionRepository.save({
        member_id: memberId,
        platform_id: 1,
        is_blocked: 0,
        is_deleted: 0,
        caste_verification_status: 'not_submitted',
        document_verification_status: 'not_submitted'
      });
    }
  
    // Step 2: Fetch dependent lookup data conditionally
    const [
      onBehalf,
      gender,
      religion,
      caste,
      sub_caste,
      sub_sub_caste,
      mother_tongue,
      height,
      bloodGroup,
      maritalStatus,
      birthPlace,
      haveChild,
      numberOfChild,
      citizenship,
      permanentCityId,
      presentCityId,
      permanentCountryId,
      presentCountryId,
      permanentStateId,
      presentStateId,
      visaStatus,
      // visaType,
      highestEducation,
      specification,
      employmentType,
      occupation,
      businessType,
      workMode,
      annualIncome,
      totalWealth,
      minHeight,
      maxHeight,
      minIncome,
      maxIncome,
      minWealth,
      maxWealth,
      complexion,
      weight,
      manglik,
      ras,
      nakshtra,
      gan,
      charan,
      nadi,
      gotra,
      fatherOccupation,
      motherOccupation,
      familyType,
      livingWithParents,
      familyStatus,
      manglikStatusFamily,
    ] = await Promise.all([
      member?.profile_for ? this.onBehalfRepository.findOne({ where: { id: member.profile_for } }) : Promise.resolve(null),
      member?.gender ? this.genderRepository.findOne({ where: { id: member.gender } }) : Promise.resolve(null),
      memberReligion?.religion_id ? this.religionRepository.findOne({ where: { id: memberReligion.religion_id } }) : Promise.resolve(null),
      memberReligion?.caste_id ? this.casteRepository.findOne({ where: { id: memberReligion.caste_id } }) : Promise.resolve(null),
      memberReligion?.sub_caste_id ? this.casteRepository.findOne({ where: { id: memberReligion.sub_caste_id } }) : Promise.resolve(null),
      memberReligion?.sub_sub_caste_id ? this.casteRepository.findOne({ where: { id: memberReligion.sub_sub_caste_id } }) : Promise.resolve(null),
      memberReligion?.mother_tongue_id ? this.languageRepository.findOne({ where: { id: memberReligion.mother_tongue_id.toString() } }) : Promise.resolve(null),
      memberPersonalBasic?.heightId ? this.heightRepository.findOne({ where: { id: memberPersonalBasic.heightId } }) : Promise.resolve(null),
      memberPersonalBasic?.bloodGroupId ? this.bloodGroupRepository.findOne({ where: { id: memberPersonalBasic.bloodGroupId.toString() } }) : Promise.resolve(null),
      memberPersonalBasic?.maritalStatusId ? this.maritalStatusRepository.findOne({ where: { id: memberPersonalBasic.maritalStatusId.toString() } }) : Promise.resolve(null),
      memberPersonalBasic?.birthPlaceId ? this.cityRepository.findOne({ where: { city_id: memberPersonalBasic.birthPlaceId } }) : Promise.resolve(null),
      memberPersonalBasic?.haveChildId ? this.haveChildsRepository.findOne({ where: { id: memberPersonalBasic.haveChildId } }) : Promise.resolve(null),
      memberPersonalBasic?.numberOfChildId ? this.noOfChildRepository.findOne({ where: { id: memberPersonalBasic.numberOfChildId } }) : Promise.resolve(null),
      residence?.citizenshipId ? this.countryRepository.findOne({ where: { countryId: residence.citizenshipId } }) : Promise.resolve(null),
      residence?.permanentCityId ? this.cityRepository.findOne({ where: { city_id: residence.permanentCityId } }) : Promise.resolve(null),
      residence?.presentCityId ? this.cityRepository.findOne({ where: { city_id: residence.presentCityId } }) : Promise.resolve(null),
      residence?.permanentCountryId ? this.countryRepository.findOne({ where: { countryId: residence.permanentCountryId } }) : Promise.resolve(null),
      residence?.presentCountryId ? this.countryRepository.findOne({ where: { countryId: residence.presentCountryId } }) : Promise.resolve(null),
      residence?.permanentStateId ? this.stateRepository.findOne({ where: { stateId: residence.permanentStateId } }) : Promise.resolve(null),
      residence?.presentStateId ? this.stateRepository.findOne({ where: { stateId: residence.presentStateId } }) : Promise.resolve(null),
      residence?.visaStatusId ? this.VisaStatusRepository.findOne({ where: { id: residence.visaStatusId } }) : Promise.resolve(null),
      // residence?.visaTypeId ? this.VisaTypeRepository.findOne({ where: { id: residence.visaTypeId } }) : Promise.resolve(null),
      educationProfession?.highestEducationId ? this.educationRepository.findOne({ where: { id: educationProfession.highestEducationId } }) : Promise.resolve(null),
      educationProfession?.specificationId ? this.specializationRepository.findOne({ where: { id: educationProfession.specificationId } }) : Promise.resolve(null),
      educationProfession?.employmentTypeId ? this.employmentTypeRepository.findOne({ where: { id: educationProfession.employmentTypeId } }) : Promise.resolve(null),
      educationProfession?.occupationId ? this.occupationRepository.findOne({ where: { id: educationProfession.occupationId } }) : Promise.resolve(null),
      educationProfession?.businessTypeId ? this.businessTypeRepository.findOne({ where: { id: educationProfession.businessTypeId ?? 0 } }) : Promise.resolve(null),
      educationProfession?.workModeId ? this.workModeRepository.findOne({ where: { id: educationProfession.workModeId } }) : Promise.resolve(null),
      educationProfession?.annualIncomeId ? this.annualIncomeRepository.findOne({ where: { id: educationProfession.annualIncomeId } }) : Promise.resolve(null),
      educationProfession?.totalWealthId ? this.wealthRangeRepository.findOne({ where: { id: educationProfession.totalWealthId } }) : Promise.resolve(null),
      partnerPreference?.minHeightId ? this.heightRepository.findOne({ where: { id: partnerPreference.minHeightId } }) : Promise.resolve(null),
      partnerPreference?.maxHeightId ? this.heightRepository.findOne({ where: { id: partnerPreference.maxHeightId } }) : Promise.resolve(null),
      partnerPreference?.minIncomeId ? this.annualIncomeRangeRepository.findOne({ where: { id: partnerPreference.minIncomeId } }) : Promise.resolve(null),
      partnerPreference?.maxIncomeId ? this.annualIncomeRangeRepository.findOne({ where: { id: partnerPreference.maxIncomeId } }) : Promise.resolve(null),
      partnerPreference?.minWealthId ? this.wealthRepository.findOne({ where: { id: partnerPreference.minWealthId } }) : Promise.resolve(null),
      partnerPreference?.maxWealthId ? this.wealthRepository.findOne({ where: { id: partnerPreference.maxWealthId } }) : Promise.resolve(null),
      memberPersonalBasic?.complexionId ? this.complexionRepository.findOne({ where: { id: memberPersonalBasic.complexionId } }) : Promise.resolve(null),
      memberPersonalBasic?.weightId ? this.WeightRepository.findOne({ where: { id: memberPersonalBasic.weightId } }) : Promise.resolve(null),
      partnerPreference?.manglikStatusId ? this.manglikRepository.findOne({ where: { id: partnerPreference.manglikStatusId } }) : Promise.resolve(null),
      memberReligionDetail?.rasId ? this.rasRepository.findOne({ where: { id: memberReligionDetail.rasId } }) : Promise.resolve(null),
      memberReligionDetail?.nakshtraId ? this.nakshtraRepository.findOne({ where: { id: memberReligionDetail.nakshtraId } }) : Promise.resolve(null),
      memberReligionDetail?.ganId ? this.ganRepository.findOne({ where: { id: memberReligionDetail.ganId } }) : Promise.resolve(null),
      memberReligionDetail?.charanId ? this.charanRepository.findOne({ where: { id: memberReligionDetail.charanId } }) : Promise.resolve(null),
      memberReligionDetail?.nadiId ? this.nadiRepository.findOne({ where: { id: memberReligionDetail.nadiId } }) : Promise.resolve(null),
      memberReligionDetail?.gotraId ? this.gotraRepository.findOne({ where: { id: memberReligionDetail.gotraId } }) : Promise.resolve(null),
      memberFamilyDetail?.fatherOccupationId ? this.occupationRepository.findOne({ where: { id: memberFamilyDetail.fatherOccupationId } }) : Promise.resolve(null),
      memberFamilyDetail?.motherOccupationId ? this.occupationRepository.findOne({ where: { id: memberFamilyDetail.motherOccupationId } }) : Promise.resolve(null),
      memberFamilyDetail?.familyTypeId ? this.familyTypeRepository.findOne({ where: { id: memberFamilyDetail.familyTypeId } }) : Promise.resolve(null),
      memberFamilyDetail?.livingWithParentsId ? this.livingWithParentsRepository.findOne({ where: { id: memberFamilyDetail.livingWithParentsId } }) : Promise.resolve(null),
      memberFamilyDetail?.familyStatusId ? this.familyStatusRepository.findOne({ where: { id: memberFamilyDetail.familyStatusId } }) : Promise.resolve(null),
      memberFamilyDetail?.manglikStatusId ? this.manglikRepository.findOne({ where: { id: memberFamilyDetail.manglikStatusId } }) : Promise.resolve(null),
    ]);
  
    // Step 3: Multi-value lookups (safe defaults)
    const religionIds = partnerPreference?.religionIds ? JSON.parse(partnerPreference.religionIds) : [];
    const casteIds = partnerPreference?.casteIds ? JSON.parse(partnerPreference.casteIds) : [];
    const motherTongueIds = partnerPreference?.motherTongueIds ? JSON.parse(partnerPreference.motherTongueIds) : [];
    const maritalStatusIds = partnerPreference?.maritalStatusIds ? JSON.parse(partnerPreference.maritalStatusIds) : [];
    const educationIds = partnerPreference?.educationIds ? JSON.parse(partnerPreference.educationIds) : [];
    const occupationIds = partnerPreference?.occupationIds ? JSON.parse(partnerPreference.occupationIds) : [];
    const countryIds = partnerPreference?.countryIds ? JSON.parse(partnerPreference.countryIds) : [];
    const stateIds = partnerPreference?.stateIds ? JSON.parse(partnerPreference.stateIds) : [];
    const cityIds = partnerPreference?.cityIds ? JSON.parse(partnerPreference.cityIds) : [];
  
    const [
      religions,
      castes,
      motherTongues,
      maritalStatuses,
      educations,
      occupations,
      countries,
      states,
      cities,
    ] = await Promise.all([
      religionIds.length ? this.religionRepository.find({ where: { id: In(religionIds) }, select: ['id', 'name'] }) : Promise.resolve([]),
      casteIds.length ? this.casteRepository.find({ where: { id: In(casteIds) }, select: ['id', 'name'] }) : Promise.resolve([]),
      motherTongueIds.length ? this.languageRepository.find({ where: { id: In(motherTongueIds) }, select: ['id', 'name'] }) : Promise.resolve([]),
      maritalStatusIds.length ? this.maritalStatusRepository.find({ where: { id: In(maritalStatusIds) }, select: ['id', 'name_en'] }) : Promise.resolve([]),
      educationIds.length ? this.educationRepository.find({ where: { id: In(educationIds) }, select: ['id', 'name'] }) : Promise.resolve([]),
      occupationIds.length ? this.occupationRepository.find({ where: { id: In(occupationIds) }, select: ['id', 'name'] }) : Promise.resolve([]),
      countryIds.length ? this.countryRepository.find({ where: { countryId: In(countryIds) }, select: ['countryId', 'name'] }) : Promise.resolve([]),
      stateIds.length ? this.stateRepository.find({ where: { stateId: In(stateIds) }, select: ['stateId', 'name'] }) : Promise.resolve([]),
      cityIds.length ? this.cityRepository.find({ where: { city_id: In(cityIds) }, select: ['city_id', 'name'] }) : Promise.resolve([]),
    ]);
  
    // Step 4: Privacy label helper
    const getPrivacyLabel = (setting: string, value: number): string => {
      const mappings: Record<string, Record<number, string>> = {
        album_privacy: { 1: 'Visible to All', 2: 'Only to Paid Matches', 3: 'Only to Interest Sent/Accepted' },
        profile_visibility: { 1: 'Show to All', 2: 'Hide From All', 3: 'Only to Matches That Fit My Criteria' },
        profile_picture_visibility: { 1: 'Visible to All', 2: 'Hide From All', 3: 'Only to Matches That Fit My Criteria' },
        contact_number_visibility: { 1: 'Visible to All', 2: 'Hide From All', 3: 'Only to Interest Sent/Accepted' },
        which_contact_number_visibility: { 1: 'Only my contact form', 2: 'Only my parent contact form', 3: 'Show both' },
        video_call_setting: { 1: 'Only from accepted interest', 2: 'Allow all matches', 3: "Don't allow video calls" },
        show_in_search_results: { 1: 'Yes', 0: 'No' },
        show_online_status: { 1: 'Yes', 0: 'No' },
      };
      return mappings[setting]?.[value] ?? 'Unknown';
    };
  
    // Step 5: Lifestyle lookups (safe)
    let dietaryHabitName = '', smokingHabitName = '', drinkingHabitName = '', motherTongueLifestyleName = '';
    let languagesKnownNames: any[] = [], hobbiesNames: any[] = [], interestsNames: any[] = [];
    let dressStyleNames: any[] = [], sportsNames: any[] = [], favouriteMusicNames: any[] = [], favouriteFoodNames: any[] = [];
  
    if (memberLifestyle) {
      const [
        dietary,
        smoking,
        drinking,
        motherTongueLang,
        languages,
        hobbies,
        interests,
        dressStyles,
        sports,
        music,
        foods,
      ] = await Promise.all([
        memberLifestyle.dietaryHabitId ? this.dietaryHabitsRepository.findOne({ where: { id: memberLifestyle.dietaryHabitId } }) : Promise.resolve(null),
        memberLifestyle.smokingHabitId ? this.smokingHabitsRepository.findOne({ where: { id: memberLifestyle.smokingHabitId } }) : Promise.resolve(null),
        memberLifestyle.drinkingHabitId ? this.drinkingHabitsRepository.findOne({ where: { id: memberLifestyle.drinkingHabitId } }) : Promise.resolve(null),
        memberLifestyle.motherTongueId ? this.languageRepository.findOne({ where: { id: memberLifestyle.motherTongueId.toString() } }) : Promise.resolve(null),
        memberLifestyle.languagesKnownIds?.length ? this.languageRepository.find({ where: { id: In(memberLifestyle.languagesKnownIds.map(id => id.toString())) } }) : Promise.resolve([]),
        memberLifestyle.hobbiesIds?.length ? this.hobbiesRepository.find({ where: { id: In(memberLifestyle.hobbiesIds) } }) : Promise.resolve([]),
        memberLifestyle.interestsIds?.length ? this.interestsRepository.find({ where: { id: In(memberLifestyle.interestsIds) } }) : Promise.resolve([]),
        memberLifestyle.dressStyleIds?.length ? this.dressStyleRepository.find({ where: { id: In(memberLifestyle.dressStyleIds) } }) : Promise.resolve([]),
        memberLifestyle.sportsIds?.length ? this.sportsRepository.find({ where: { id: In(memberLifestyle.sportsIds) } }) : Promise.resolve([]),
        memberLifestyle.favouriteMusicIds?.length ? this.musicRepository.find({ where: { id: In(memberLifestyle.favouriteMusicIds) } }) : Promise.resolve([]),
        memberLifestyle.favouriteFoodIds?.length ? this.favouriteFoodRepository.find({ where: { id: In(memberLifestyle.favouriteFoodIds) } }) : Promise.resolve([]),
      ]);
      dietaryHabitName = dietary?.name || '';
      smokingHabitName = smoking?.name || '';
      drinkingHabitName = drinking?.name || '';
      motherTongueLifestyleName = motherTongueLang?.name || '';
      languagesKnownNames = languages.map(l => ({ id: l.id, name: l.name }));
      hobbiesNames = hobbies.map(h => ({ id: h.id, name: h.name }));
      interestsNames = interests.map(i => ({ id: i.id, name: i.name }));
      dressStyleNames = dressStyles.map(d => ({ id: d.id, name: d.name }));
      sportsNames = sports.map(s => ({ id: s.id, name: s.name }));
      favouriteMusicNames = music.map(m => ({ id: m.id, name: m.name }));
      favouriteFoodNames = foods.map(f => ({ id: f.id, name: f.name }));
    }
  
    // Step 6: Family assets lookup
    let familyAssetsNames: any[] = [];
    if (memberFamilyDetail?.familyAssetsIds) {
      const assetIds = memberFamilyDetail.familyAssetsIds.split(',').map(id => parseInt(id.trim()));
      if (assetIds.length) {
        familyAssetsNames = await this.familyAssetsRepository.find({ 
          where: { id: In(assetIds) }, 
          select: ['id', 'name'] 
        });
      }
    }
  
    // Step 7: Privacy defaults
    const albumPrivacyId = privacySettings?.albumPrivacy ?? 1;
    const profileVisibilityId = privacySettings?.profileVisibility ?? 1;
    const profilePictureVisibilityId = privacySettings?.profilePictureVisibility ?? 1;
    const contactNumberVisibilityId = privacySettings?.contactNumberVisibility ?? 1;
    const whichContactNumberVisibilityId = privacySettings?.whichContactNumberVisibility ?? 1;
    const videoCallSettingId = privacySettings?.videoCallSetting ?? 1;
    const showInSearchResultsId = privacySettings?.showInSearchResults ?? 1;
    const showOnlineStatusId = privacySettings?.showOnlineStatus ?? 1;
  
    // Step 8: Build final data object with admin actions included
    const data = {
      // Basic Info
      id: member?.id ?? null,
      mobile_no: member?.mobile_no ?? null,
      email: member?.email ?? null,
      profile_for: member?.profile_for ?? null,
      profile_for_name: onBehalf?.on_behalf ?? null,
      gender: member?.gender ?? null,
      gender_name: gender?.gender ?? null,
      first_name: member?.first_name ?? null,
      middle_name: member?.middle_name ?? null,
      last_name: member?.last_name ?? null,
      date_of_birth: member?.date_of_birth ?? null,
      introduction: memberAboutUs?.introduction ?? null,
    
      // Religion
      memberReligionId: memberReligion?.id ?? null,
      religion_id: memberReligion?.religion_id ?? null,
      religion_id_name: religion?.name ?? null,
      caste_id: memberReligion?.caste_id ?? null,
      caste_id_name: caste?.name ?? null,
      sub_caste_id: memberReligion?.sub_caste_id ?? null,
      sub_caste_id_name: sub_caste?.name ?? null,
      sub_sub_caste_id: memberReligion?.sub_sub_caste_id ?? null,
      sub_sub_caste_id_name: sub_sub_caste?.name ?? null,
      mother_tongue_id: memberReligion?.mother_tongue_id ?? null,
      mother_tongue_id_name: mother_tongue?.name ?? null,
    
      // Basic Details
      personalBasicId: memberPersonalBasic?.id ?? null,
      height_id: memberPersonalBasic?.heightId ?? null,
      height_id_name: height?.ft_value ?? null,
      weight_id: memberPersonalBasic?.weightId ?? null,
      weight_id_name: weight?.name ?? null,
      blood_group_id: memberPersonalBasic?.bloodGroupId ?? null,
      blood_group_id_name: bloodGroup?.name ?? null,
      complexion_id: memberPersonalBasic?.complexionId ?? null,
      complexion_id_name: complexion?.name ?? null,
      lens: memberPersonalBasic?.lens ?? null,
      spectacles: memberPersonalBasic?.spectacles ?? null,
      marital_status_id: memberPersonalBasic?.maritalStatusId ?? null,
      marital_status_id_name: maritalStatus?.name_en ?? null,
      have_child_id: memberPersonalBasic?.haveChildId ?? null,
      have_child_id_name: haveChild?.name ?? null,
      number_of_child_id: memberPersonalBasic?.numberOfChildId ?? null,
      number_of_child_id_name: numberOfChild?.name ?? null,
      birth_place_id: memberPersonalBasic?.birthPlaceId ?? null,
      birth_place_id_name: birthPlace?.name ?? null,
      birth_time: memberPersonalBasic?.birthTime ?? null,
      has_disability: memberPersonalBasic?.hasDisability ?? null,
      disability_details: memberPersonalBasic?.disabilityDetails ?? null,
    
      // Location
      residenceId: residence?.id ?? null,
      citizenship_id: residence?.citizenshipId ?? null,
      citizenship_id_name: citizenship?.name ?? null,
      // currentResidence: residence?.currentResidence ?? null,
      isAbroad: residence?.isAbroad ?? null,
      // is_nri: residence?.isNri ?? null,
      isSameAsPermanent: residence?.isSameAsPermanent ?? null,
      isReadyToRelocate: residence?.isReadyToRelocate ?? null,
      permanent_city_id: residence?.permanentCityId ?? null,
      permanent_city_id_name: permanentCityId?.name ?? null,
      permanent_country_id: residence?.permanentCountryId ?? null,
      permanent_country_id_name: permanentCountryId?.name ?? null,
      permanent_state_id: residence?.permanentStateId ?? null,
      permanent_state_id_name: permanentStateId?.name ?? null,
      present_city_id: residence?.presentCityId ?? null,
      present_city_id_name: presentCityId?.name ?? null,
      present_country_id: residence?.presentCountryId ?? null,
      present_country_id_name: presentCountryId?.name ?? null,
      present_state_id: residence?.presentStateId ?? null,
      present_state_id_name: presentStateId?.name ?? null,
      visaStatusId: residence?.visaStatusId ?? null,
      visaStatusId_name: visaStatus?.name ?? null,
      // visaTypeId: residence?.visaTypeId ?? null,
      // visaTypeId_name: visaType?.name ?? null,
    
      // Education & Profession
      educationProfessionId: educationProfession?.id ?? null,
      highest_education_id: educationProfession?.highestEducationId ?? null,
      highest_education_id_name: highestEducation?.name ?? null,
      highestEducationOther: educationProfession?.highestEducationOther ?? null,
      specification_id: educationProfession?.specificationId ?? null,
      specification_id_name: specification?.name ?? null,
      specificationOther: educationProfession?.specificationOther ?? null,
      employment_type_id: educationProfession?.employmentTypeId ?? null,
      employment_type_id_name: employmentType?.name ?? null,
      occupation_id: educationProfession?.occupationId ?? null,
      occupation_id_name: occupation?.name ?? null,
      business_type_id: educationProfession?.businessTypeId ?? null,
      business_type_id_name: businessType?.name ?? null,
      businessLocation: educationProfession?.businessLocation ?? null,
      designation: educationProfession?.designation ?? null,
      companyName: educationProfession?.companyName ?? null,
      jobTitle: educationProfession?.jobTitle ?? null,
      work_mode_id: educationProfession?.workModeId ?? null,
      work_mode_id_name: workMode?.name ?? null,
      workLocation: educationProfession?.workLocation ?? null,
      annual_income_id: educationProfession?.annualIncomeId ?? null,
      annual_income_id_name: annualIncome?.name ?? null,
      total_wealth_id: educationProfession?.totalWealthId ?? null,
      total_wealth_id_name: totalWealth?.name ?? null,
    
      // Partner Preference
      partnerPreferenceId: partnerPreference?.id ?? null,
      minAge: partnerPreference?.minAge ?? null,
      maxAge: partnerPreference?.maxAge ?? null,
      min_height_id: partnerPreference?.minHeightId ?? null,
      min_height_id_name: minHeight?.ft_value ?? null,
      max_height_id: partnerPreference?.maxHeightId ?? null,
      max_height_id_name: maxHeight?.ft_value ?? null,
      manglik_status_id: partnerPreference?.manglikStatusId ?? null,
      manglik_status_id_name: manglik?.name ?? null,
      min_income_id: partnerPreference?.minIncomeId ?? null,
      min_income_id_name: minIncome?.name ?? null,
      max_income_id: partnerPreference?.maxIncomeId ?? null,
      max_income_id_name: maxIncome?.name ?? null,
      min_wealth_id: partnerPreference?.minWealthId ?? null,
      min_wealth_id_name: minWealth?.name ?? null,
      max_wealth_id: partnerPreference?.maxWealthId ?? null,
      max_wealth_id_name: maxWealth?.name ?? null,
      religion_ids: partnerPreference?.religionIds ?? null,
      religion_ids_name: JSON.stringify(religions),
      caste_ids: partnerPreference?.casteIds ?? null,
      caste_ids_name: JSON.stringify(castes),
      mother_tongue_ids: partnerPreference?.motherTongueIds ?? null,
      mother_tongue_ids_name: JSON.stringify(motherTongues),
      marital_status_ids: partnerPreference?.maritalStatusIds ?? null,
      marital_status_ids_name: JSON.stringify(maritalStatuses),
      education_ids: partnerPreference?.educationIds ?? null,
      education_ids_name: JSON.stringify(educations),
      occupation_ids: partnerPreference?.occupationIds ?? null,
      occupation_ids_name: JSON.stringify(occupations),
      country_ids: partnerPreference?.countryIds ?? null,
      country_ids_name: JSON.stringify(countries),
      state_ids: partnerPreference?.stateIds ?? null,
      state_ids_name: JSON.stringify(states),
      city_ids: partnerPreference?.cityIds ?? null,
      city_ids_name: JSON.stringify(cities),
    
      // Privacy Settings
      album_privacy: albumPrivacyId,
      album_privacy_name: getPrivacyLabel('album_privacy', albumPrivacyId),
      profile_visibility: profileVisibilityId,
      profile_visibility_name: getPrivacyLabel('profile_visibility', profileVisibilityId),
      profile_picture_visibility: profilePictureVisibilityId,
      profile_picture_visibility_name: getPrivacyLabel('profile_picture_visibility', profilePictureVisibilityId),
      contact_number_visibility: contactNumberVisibilityId,
      contact_number_visibility_name: getPrivacyLabel('contact_number_visibility', contactNumberVisibilityId),
      which_contact_number_visibility: whichContactNumberVisibilityId,
      which_contact_number_visibility_name: getPrivacyLabel('which_contact_number_visibility', whichContactNumberVisibilityId),
      video_call_setting: videoCallSettingId,
      video_call_setting_name: getPrivacyLabel('video_call_setting', videoCallSettingId),
      show_in_search_results: showInSearchResultsId,
      show_in_search_results_name: getPrivacyLabel('show_in_search_results', showInSearchResultsId),
      show_online_status: showOnlineStatusId,
      show_online_status_name: getPrivacyLabel('show_online_status', showOnlineStatusId),
    
      // Life Style & Interests
      lifestyleId: memberLifestyle?.id ?? null,
      dietary_habit_id: memberLifestyle?.dietaryHabitId ?? null,
      dietary_habit_name: dietaryHabitName,
      smoking_habit_id: memberLifestyle?.smokingHabitId ?? null,
      smoking_habit_name: smokingHabitName,
      drinking_habit_id: memberLifestyle?.drinkingHabitId ?? null,
      drinking_habit_name: drinkingHabitName,
      mother_tongue_lifestyle_id: memberLifestyle?.motherTongueId ?? null,
      mother_tongue_lifestyle_name: motherTongueLifestyleName,
      languages_known_ids: memberLifestyle?.languagesKnownIds ?? [],
      languages_known_names: languagesKnownNames,
      hobbies_ids: memberLifestyle?.hobbiesIds ?? [],
      hobbies_names: hobbiesNames,
      interests_ids: memberLifestyle?.interestsIds ?? [],
      interests_names: interestsNames,
      dress_style_ids: memberLifestyle?.dressStyleIds ?? [],
      dress_style_names: dressStyleNames,
      sports_ids: memberLifestyle?.sportsIds ?? [],
      sports_names: sportsNames,
      favourite_music_ids: memberLifestyle?.favouriteMusicIds ?? [],
      favourite_music_names: favouriteMusicNames,
      favourite_food_ids: memberLifestyle?.favouriteFoodIds ?? [],
      favourite_food_names: favouriteFoodNames,
    
      // Spiritual & Social
      manglik_status_spiritual_id: memberReligionDetail?.manglikStatusId ?? null,
      manglik_status_spiritual_name: memberReligionDetail?.manglikStatusId ? manglik?.name : null,
      ras_id: memberReligionDetail?.rasId ?? null,
      ras_name: ras?.name ?? null,
      nakshtra_id: memberReligionDetail?.nakshtraId ?? null,
      nakshtra_name: nakshtra?.name ?? null,
      gan_id: memberReligionDetail?.ganId ?? null,
      gan_name: gan?.name ?? null,
      charan_id: memberReligionDetail?.charanId ?? null,
      charan_name: charan?.name ?? null,
      nadi_id: memberReligionDetail?.nadiId ?? null,
      nadi_name: nadi?.name ?? null,
      gotra_id: memberReligionDetail?.gotraId ?? null,
      gotra_name: gotra?.name ?? null,
    
      // Family Details
      familyDetailsId: memberFamilyDetail?.id ?? null,
      father_name: memberFamilyDetail?.fatherName ?? null,
      mother_name: memberFamilyDetail?.motherName ?? null,
      father_occupation_id: memberFamilyDetail?.fatherOccupationId ?? null,
      father_occupation_name: fatherOccupation?.name ?? null,
      mother_occupation_id: memberFamilyDetail?.motherOccupationId ?? null,
      mother_occupation_name: motherOccupation?.name ?? null,
      number_of_brothers_id: memberFamilyDetail?.numberOfBrothersId ?? null,
      number_of_brothers_name: null,
      number_of_married_brothers_id: memberFamilyDetail?.numberOfMarriedBrothersId ?? null,
      number_of_married_brothers_name: null,
      number_of_sisters_id: memberFamilyDetail?.numberOfSistersId ?? null,
      number_of_sisters_name: null,
      number_of_married_sisters_id: memberFamilyDetail?.numberOfMarriedSistersId ?? null,
      number_of_married_sisters_name: null,
      parents_mobile_no: memberFamilyDetail?.parentsMobileNo ?? null,
      family_type_id: memberFamilyDetail?.familyTypeId ?? null,
      family_type_name: familyType?.name ?? null,
      family_assets_ids: memberFamilyDetail?.familyAssetsIds ?? null,
      family_assets_names: familyAssetsNames,
      living_with_parents_id: memberFamilyDetail?.livingWithParentsId ?? null,
      living_with_parents_name: livingWithParents?.name ?? null,
      family_status_id: memberFamilyDetail?.familyStatusId ?? null,
      family_status_name: familyStatus?.name ?? null,
      manglik_status_family_id: memberFamilyDetail?.manglikStatusId ?? null,
      manglik_status_family_name: manglikStatusFamily?.name ?? null,
    
      // ========== ADMIN ACTIONS (Critical for frontend) ==========
      admin_actions: {
        is_blocked: adminAction?.is_blocked ?? 0,
        is_deleted: adminAction?.is_deleted ?? 0,
        blocked_at: adminAction?.blocked_at ?? null,
        blocked_by: adminAction?.blocked_by ?? null,
        block_reason: adminAction?.block_reason ?? null,
        unblocked_at: adminAction?.unblocked_at ?? null,
        deleted_at: adminAction?.deleted_at ?? null,
        deleted_by: adminAction?.deleted_by ?? null,
        delete_reason: adminAction?.delete_reason ?? null,
        restored_at: adminAction?.restored_at ?? null,
        
        // Plan info
        current_plan_id: adminAction?.current_plan_id ?? null,
        current_plan_name: adminAction?.current_plan_name ?? null,
        plan_start_date: adminAction?.plan_start_date ?? null,
        plan_end_date: adminAction?.plan_end_date ?? null,
        plan_amount: adminAction?.plan_amount ?? null,
        plan_assigned_at: adminAction?.plan_assigned_at ?? null,
        
        // Caste verification
        caste_verification_status: adminAction?.caste_verification_status ?? 'not_submitted',
        caste_verification_document_path: adminAction?.caste_verification_document_path ?? null,
        caste_verification_document_name: adminAction?.caste_verification_document_name ?? null,
        caste_verification_submitted_at: adminAction?.caste_verification_submitted_at ?? null,
        caste_verification_verified_at: adminAction?.caste_verification_verified_at ?? null,
        caste_verification_rejected_at: adminAction?.caste_verification_rejected_at ?? null,
        caste_verification_rejection_reason: adminAction?.caste_verification_rejection_reason ?? null,
        caste_verification_flag_sent_at: adminAction?.caste_verification_flag_sent_at ?? null,
        
        // Document verification
        document_verification_status: adminAction?.document_verification_status ?? 'not_submitted',
        document_verification_document_path: adminAction?.document_verification_document_path ?? null,
        document_verification_document_name: adminAction?.document_verification_document_name ?? null,
        document_verification_submitted_at: adminAction?.document_verification_submitted_at ?? null,
        document_verification_verified_at: adminAction?.document_verification_verified_at ?? null,
        document_verification_rejected_at: adminAction?.document_verification_rejected_at ?? null,
        document_verification_rejection_reason: adminAction?.document_verification_rejection_reason ?? null,
        document_verification_flag_sent_at: adminAction?.document_verification_flag_sent_at ?? null,
      }
    };
  
    return { data };
  }

  // async getPlansForMember(memberId: number): Promise<PlanResponse[]> {
  //   // 1. Fetch member data
  //   const [member, residence, education, personal, Residence, Religion] = await Promise.all([
  //     this.memberRepository.findOne({ where: { id: memberId } }),
  //     this.memberResidenceRepository.findOne({ where: { memberId } }),
  //     this.memberEducationProfessionRepository.findOne({ where: { memberId: memberId.toString() } }),
  //     this.memberPersonalBasicRepository.findOne({ where: { memberId } }),
  //     this.memberResidenceRepository.findOne({ where: { memberId } }),
  //     this.memberReligionRepository.findOne({ where: { member_id: memberId } }),
  //   ]);

  //   console.log("Okay test Data", member, residence, education, personal, Residence, Religion);

  //   if (!member) throw new NotFoundException('Member not found');

  //   // Calculate age
  //   const age = this.getAge(member.date_of_birth);
  //   const gender = member.gender;
  //   const isAbroad = residence?.isAbroad === 1;

  //   // Location (fallback to permanent if present not set)
  //   const cityId = residence?.presentCityId || residence?.permanentCityId;
  //   const stateId = residence?.presentStateId || residence?.permanentStateId;
  //   const countryId = residence?.presentCountryId || residence?.permanentCountryId;

  //   // Income range
  //   let incomeRange: { min: number; max: number } = { min: 0, max: 0 };
  //   if (education?.annualIncomeId) {
  //     const inc = await this.annualIncomeRepository.findOne({ where: { id: education.annualIncomeId } });
  //     if (inc) incomeRange = { min: inc.min, max: inc.max };
  //   }

  //   // Wealth range
  //   let wealthRange: { min: number; max: number } = { min: 0, max: 0 };
  //   if (education?.totalWealthId) {
  //     const wealth = await this.wealthRangeRepository.findOne({ where: { id: education.totalWealthId } });
  //     if (wealth) wealthRange = { min: Number(wealth.min_net_worth), max: Number(wealth.max_net_worth) };
  //   }

  //   // 2. Fetch all active offers (valid today)
  //   const now = new Date();
  //   const activeOffers = await this.offerRepo
  //     .createQueryBuilder('offer')
  //     .where('offer.is_active = 1')
  //     .andWhere('offer.deleted_at IS NULL')
  //     .andWhere(
  //       '(offer.start_date IS NULL OR offer.start_date <= :now) AND (offer.end_date IS NULL OR offer.end_date >= :now)',
  //       { now }
  //     )
  //     .getMany();

  //   // 3. Evaluate conditions for each offer
  //   const eligibleOffers: PlanOffer[] = [];

  //   for (const offer of activeOffers) {
  //     // Find all conditions that include this offer ID
  //     const conditions = await this.conditionRepo
  //       .createQueryBuilder('c')
  //       .where('c.is_active = 1')
  //       .andWhere('c.deleted_at IS NULL')
  //       .andWhere('JSON_CONTAINS(c.applicable_discount_ids, :offerId)', { offerId: JSON.stringify(offer.id) })
  //       .getMany();

  //     const allPassed = conditions.every(cond => this.checkCondition(cond, {
  //       age,
  //       gender,
  //       cityId,
  //       stateId,
  //       countryId,
  //       incomeRange,
  //       wealthRange,
  //       isAbroad,
  //     }));

  //     if (allPassed) {
  //       eligibleOffers.push(offer);
  //     }
  //   }

  //   if (eligibleOffers.length === 0) {
  //     return []; // No eligible plans
  //   }

  //   // 4. Get unique plan IDs from eligible offers
  //   const planIds = [...new Set(eligibleOffers.map(o => o.planId))];

  //   // 5. Fetch plans with features and durations
  //   const plans = await this.planRepo.find({ where: { id: In(planIds) } });
  //   const features = await this.featureRepo.find({ where: { planId: In(planIds) } });
  //   const allDurationIds = [...new Set(plans.flatMap(p => p.durationIds || '[]'))];
  //   const durations = await this.durationRepo.find({ where: { id: In(allDurationIds) } });

  //   // 6. Build response
  //   const result: PlanResponse[] = plans.map(plan => {
  //     const planFeatures = features
  //       .filter(f => f.planId === plan.id)
  //       .map(f => ({
  //         id: f.id,
  //         name: f.name,
  //         description: f.description,
  //         units: f.units,
  //       }));

  //     const planDurationIds = plan.durationIds || '[]';
  //     const planDurations = durations
  //       .filter(d => planDurationIds.includes(d.id))
  //       .map(d => ({
  //         id: d.id,
  //         duration_days: d.durationDays,
  //         display_name: d.displayName,
  //         description: d.description,
  //       }));

  //     const planOffers = eligibleOffers
  //       .filter(o => o.planId === plan.id)
  //       .map(o => ({
  //         id: o.id,
  //         name: o.name,
  //         description: o.description,
  //         discount_type: o.discountType,
  //         discount_value: Number(o.discountValue),
  //         applicable_duration_ids: o.applicableDurationIds || '[]',
  //         applicable_device_codes: o.applicableDeviceCodes ? o.applicableDeviceCodes : null,
  //         start_date: o.startDate,
  //         end_date: o.endDate,
  //         conflict_handle_discount: o.conflictHandleDiscount,
  //       }));

  //     // Determine best offer (using "Highest" rule as an example)
  //     const bestOffer = planOffers.length > 0
  //       ? this.pickBestOffer(planOffers, planOffers[0].conflict_handle_discount)
  //       : undefined;

  //     return {
  //       id: plan.id,
  //       platform_id: plan.platformId,
  //       name: plan.name,
  //       slug: plan.slug,
  //       description: plan.description,
  //       monthly_price: plan.monthlyPrice,
  //       features: planFeatures,
  //       durations: planDurations,
  //       offers: planOffers,
  //       best_offer: bestOffer,
  //     };
  //   });

  //   return result;
  // }

  async getPlansForMember(memberId: number): Promise<PlanResponse[]> {
    // 1. Fetch member data
    const [member, residence, education, personal, religion] = await Promise.all([
      this.memberRepository.findOne({ where: { id: memberId } }),
      this.memberResidenceRepository.findOne({ where: { memberId } }),
      this.memberEducationProfessionRepository.findOne({ where: { memberId: memberId.toString() } }),
      this.memberPersonalBasicRepository.findOne({ where: { memberId } }),
      this.memberReligionRepository.findOne({ where: { member_id: memberId } }),
    ]);

    if (!member) throw new NotFoundException('Member not found');

    // 2. Prepare member attributes
    const age = this.getAge(member.date_of_birth);
    const gender = member.gender;
    const isAbroad = residence?.isAbroad === 1;

    const cityId = residence?.presentCityId || residence?.permanentCityId;
    const stateId = residence?.presentStateId || residence?.permanentStateId;
    const countryId = residence?.presentCountryId || residence?.permanentCountryId;

    // Income range
    let incomeRange = { min: 0, max: 0 };
    if (education?.annualIncomeId) {
      const inc = await this.annualIncomeRepository.findOne({ where: { id: education.annualIncomeId } });
      if (inc) incomeRange = { min: inc.min, max: inc.max };
    }

    // Wealth range
    let wealthRange = { min: 0, max: 0 };
    if (education?.totalWealthId) {
      const wealth = await this.wealthRangeRepository.findOne({ where: { id: education.totalWealthId } });
      if (wealth) {
        wealthRange = {
          min: Number(wealth.min_net_worth),
          max: Number(wealth.max_net_worth),
        };
      }
    }

    // 3. 🔥 Get Eligible Platforms
    const platforms = await this.platformRepository.find({
      // where: { is_active: 1, deleted_at: null },
    });

    const eligiblePlatforms = platforms.filter(p =>
      this.matchesPlatformCondition(p.religionIds, religion?.religion_id) &&
      this.matchesPlatformCondition(p.casteIds, religion?.caste_id) &&
      this.matchesPlatformCondition(p.countryIds, countryId) &&
      this.matchesPlatformCondition(p.stateIds, stateId) &&
      this.matchesPlatformCondition(p.motherTongueIds, religion?.mother_tongue_id)
    );
    // console.log("Okay test Data:- ", eligiblePlatforms, member, residence, education, personal, religion);
    const eligiblePlatformIds = eligiblePlatforms.map(p => p.id);

    if (eligiblePlatformIds.length === 0) return [];

    // 4. Fetch active offers
    const now = new Date();
    const activeOffers = await this.offerRepo
      .createQueryBuilder('offer')
      .where('offer.is_active = 1')
      .andWhere('offer.deleted_at IS NULL')
      .andWhere(
        '(offer.start_date IS NULL OR offer.start_date <= :now) AND (offer.end_date IS NULL OR offer.end_date >= :now)',
        { now }
      )
      .getMany();

    // 5. Evaluate conditions
    const eligibleOffers: PlanOffer[] = [];

    for (const offer of activeOffers) {
      const conditions = await this.conditionRepo
        .createQueryBuilder('c')
        .where('c.is_active = 1')
        .andWhere('c.deleted_at IS NULL')
        .andWhere('JSON_CONTAINS(c.applicable_discount_ids, :offerId)', {
          offerId: JSON.stringify(offer.id),
        })
        .getMany();

      const isValid = conditions.every(cond =>
        this.checkCondition(cond, {
          age,
          gender,
          cityId,
          stateId,
          countryId,
          incomeRange,
          wealthRange,
          isAbroad,
        })
      );

      if (isValid) {
        eligibleOffers.push(offer);
      }
    }

    if (eligibleOffers.length === 0) return [];

    // 6. Get plan IDs
    const planIds = [...new Set(eligibleOffers.map(o => o.planId))];
    console.log("Okay Test Dat hitesh :- ", planIds, eligiblePlatformIds);
    // 7. 🔥 Filter plans by platform also
    const plans = await this.planRepo.find({
      where: {
        id: In(planIds),
        platformId: In(eligiblePlatformIds),
      },
    });
    console.log("Okay Test Dat hitesh 000:- ", plans);
    if (plans.length === 0) return [];

    const features = await this.featureRepo.find({
      where: { planId: In(planIds) },
    });

    const allDurationIds = [...new Set(plans.flatMap(p => p.durationIds || []))];

    const durations = await this.durationRepo.find({
      where: { id: In(allDurationIds) },
    });

    // 8. Build response
    return plans.map(plan => {
      const planFeatures = features
        .filter(f => f.planId === plan.id)
        .map(f => ({
          id: f.id,
          name: f.name,
          description: f.description,
          units: f.units,
        }));

      const planDurations = durations
        .filter(d => (plan.durationIds || []).includes(d.id))
        .map(d => ({
          id: d.id,
          duration_days: d.durationDays,
          display_name: d.displayName,
          description: d.description,
        }));

      const planOffers = eligibleOffers
        .filter(o => o.planId === plan.id)
        .map(o => ({
          id: o.id,
          name: o.name,
          description: o.description,
          discount_type: o.discountType,
          discount_value: Number(o.discountValue),
          applicable_duration_ids: o.applicableDurationIds || [],
          applicable_device_codes: o.applicableDeviceCodes || null,
          start_date: o.startDate,
          end_date: o.endDate,
          conflict_handle_discount: o.conflictHandleDiscount,
        }));

      const bestOffer = planOffers.length
        ? this.pickBestOffer(planOffers, planOffers[0].conflict_handle_discount)
        : undefined;

      return {
        id: plan.id,
        platform_id: plan.platformId,
        name: plan.name,
        slug: plan.slug,
        description: plan.description,
        monthly_price: plan.monthlyPrice,
        features: planFeatures,
        durations: planDurations,
        offers: planOffers,
        best_offer: bestOffer,
      };
    });
  }

  private matchesPlatformCondition(
    platformValue: number[] | null | undefined,
    memberValue?: number
  ): boolean {
    // No restriction defined → everyone is eligible
    if (!platformValue || platformValue.length === 0) return true;

    // Restriction exists but member has no value → not eligible
    if (memberValue === undefined || memberValue === null) return false;

    return platformValue.includes(memberValue);
  }

  // private matchesPlatformCondition(
  //   platformValue: string | null,
  //   memberValue?: number
  // ): boolean {
  //   if (!platformValue) return true;

  //   let arr: number[] = [];
  //   try {
  //     arr = JSON.parse(platformValue);
  //   } catch {
  //     return true;
  //   }

  //   if (!arr.length) return true;

  //   return memberValue ? arr.includes(memberValue) : false;
  // }

  private getAge(dob: string | Date): number {
    const today = new Date();
    const birth = new Date(dob);
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age;
  }

  private checkCondition(
    cond: OfferCondition,
    member: {
      age: number;
      gender: number;
      cityId?: number;
      stateId?: number;
      countryId?: number;
      incomeRange: { min: number; max: number };
      wealthRange: { min: number; max: number };
      isAbroad: boolean;
    }
  ): boolean {
    // Age
    if (cond.minAge !== null && member.age < cond.minAge) return false;
    if (cond.maxAge !== null && member.age > cond.maxAge) return false;

    // Gender
    if (cond.gender && ! cond.gender .includes(member.gender)) return false;

    // Location (if not null, member must be in that list)
    if (cond.city && member.cityId) {
      const cities = cond.city;
      if (!cities.includes(member.cityId)) return false;
    }
    if (cond.state && member.stateId) {
      const states = cond.state;
      if (!states.includes(member.stateId)) return false;
    }
    if (cond.country && member.countryId) {
      const countries = cond.country;
      if (!countries.includes(member.countryId)) return false;
    }

    // Income
    if (cond.minAnnualIncome !== null && member.incomeRange.max < cond.minAnnualIncome) return false;
    if (cond.maxAnnualIncome !== null && member.incomeRange.min > cond.maxAnnualIncome) return false;

    // Wealth
    if (cond.minWealth !== null && member.wealthRange.max < cond.minWealth) return false;
    if (cond.maxWealth !== null && member.wealthRange.min > cond.maxWealth) return false;

    // NRI
    if (cond.nri === 1 && !member.isAbroad) return false;

    return true;
  }

  private pickBestOffer(
    offers: OfferResponse[],
    conflictRule: number
  ): OfferResponse | undefined {
    if (offers.length === 1) return offers[0];
    switch (conflictRule) {
      case 1: // Highest discount value
        return offers.reduce((best, cur) =>
          cur.discount_value > best.discount_value ? cur : best
        );
      case 2: // Lowest discount value
        return offers.reduce((best, cur) =>
          cur.discount_value < best.discount_value ? cur : best
        );
      case 3: // Newest (by start_date, fallback id)
        return offers.reduce((best, cur) => {
          const d1 = best.start_date ? new Date(best.start_date).getTime() : 0;
          const d2 = cur.start_date ? new Date(cur.start_date).getTime() : 0;
          return d2 > d1 ? cur : best;
        });
      case 4: // Oldest
        return offers.reduce((best, cur) => {
          const d1 = best.start_date ? new Date(best.start_date).getTime() : Infinity;
          const d2 = cur.start_date ? new Date(cur.start_date).getTime() : Infinity;
          return d2 < d1 ? cur : best;
        });
      case 5: // Stack (return all? not possible for a single "best")
        return offers[0]; // fallback
      default:
        return offers[0];
    }
  }

  async getAllWeight(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Weight>> {
    const { search, sortBy = 'id', sortOrder = 'ASC', } = query;
    const qb = this.WeightRepository.createQueryBuilder('tbl_weight');
    if (search) {
      qb.andWhere(
        '(tbl_weight.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_weight.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllSmokingHabits(query: MemberGetsQueryDto,): Promise<PaginatedResponse<SmokingHabits>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.smokingHabitsRepository.createQueryBuilder('tbl_smoking_habits');
    if (search) {
      qb.andWhere(
        '(tbl_smoking_habits.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_smoking_habits.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();
    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllDietaryHabits(query: MemberGetsQueryDto,): Promise<PaginatedResponse<DietaryHabits>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.dietaryHabitsRepository.createQueryBuilder('tbl_dietary_habits');
    if (search) {
      qb.andWhere(
        '(tbl_dietary_habits.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_dietary_habits.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();
    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllDrinkingHabits(query: MemberGetsQueryDto,): Promise<PaginatedResponse<DrinkingHabits>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.drinkingHabitsRepository.createQueryBuilder('tbl_drinking_habits');
    if (search) {
      qb.andWhere(
        '(tbl_drinking_habits.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_drinking_habits.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();
    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllInterests(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Interests>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.interestsRepository.createQueryBuilder('tbl_interests');
    if (search) {
      qb.andWhere(
        '(tbl_interests.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_interests.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();
    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllFavouriteFood(query: MemberGetsQueryDto,): Promise<PaginatedResponse<FavouriteFood>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.favouriteFoodRepository.createQueryBuilder('tbl_favourite_food');
    if (search) {
      qb.andWhere(
        '(tbl_favourite_food.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_favourite_food.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();
    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllSports(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Sports>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.sportsRepository.createQueryBuilder('tbl_sports');
    if (search) {
      qb.andWhere(
        '(tbl_sports.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_sports.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();
    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllMusic(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Music>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.musicRepository.createQueryBuilder('tbl_music');
    if (search) {
      qb.andWhere(
        '(tbl_music.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_music.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();
    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllHobbies(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Hobbies>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.hobbiesRepository.createQueryBuilder('tbl_hobbies');
    if (search) {
      qb.andWhere(
        '(tbl_hobbies.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_hobbies.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();
    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllDressStyle(query: MemberGetsQueryDto,): Promise<PaginatedResponse<DressStyle>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.dressStyleRepository.createQueryBuilder('tbl_dress_style');
    if (search) {
      qb.andWhere(
        '(tbl_dress_style.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_dress_style.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();
    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }


  async getAllFamilyStatus(query: MemberGetsQueryDto,): Promise<PaginatedResponse<FamilyStatus>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.familyStatusRepository.createQueryBuilder('tbl_family_status');
    if (search) {
      qb.andWhere(
        '(tbl_family_status.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_family_status.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllFamilyAssets(query: MemberGetsQueryDto,): Promise<PaginatedResponse<FamilyAssets>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.familyAssetsRepository.createQueryBuilder('tbl_family_assets');
    if (search) {
      qb.andWhere(
        '(tbl_family_assets.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_family_assets.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllFamilyType(query: MemberGetsQueryDto,): Promise<PaginatedResponse<FamilyType>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.familyTypeRepository.createQueryBuilder('tbl_family_type');
    if (search) {
      qb.andWhere(
        '(tbl_family_type.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_family_type.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllGotra(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Gotra>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.gotraRepository.createQueryBuilder('tbl_gotra');
    if (search) {
      qb.andWhere(
        '(tbl_gotra.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_gotra.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllLivingWithParents(query: MemberGetsQueryDto,): Promise<PaginatedResponse<LivingWithParents>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.livingWithParentsRepository.createQueryBuilder('tbl_living_with_parents');
    if (search) {
      qb.andWhere(
        '(tbl_living_with_parents.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_living_with_parents.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllRas(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Ras>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.rasRepository.createQueryBuilder('tbl_ras');
    if (search) {
      qb.andWhere(
        '(tbl_ras.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_ras.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllNadi(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Nadi>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.nadiRepository.createQueryBuilder('tbl_nadi');
    if (search) {
      qb.andWhere(
        '(tbl_nadi.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_nadi.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllCharan(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Charan>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.charanRepository.createQueryBuilder('tbl_charan');
    if (search) {
      qb.andWhere(
        '(tbl_charan.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_charan.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllGan(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Gan>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.ganRepository.createQueryBuilder('tbl_gan');
    if (search) {
      qb.andWhere(
        '(tbl_gan.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_gan.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllNakshtra(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Nakshtra>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.nakshtraRepository.createQueryBuilder('tbl_nakshtra');
    if (search) {
      qb.andWhere(
        '(tbl_nakshtra.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_nakshtra.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllManglik(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Manglik>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.manglikRepository.createQueryBuilder('tbl_manglik');
    if (search) {
      qb.andWhere(
        '(tbl_manglik.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`tbl_manglik.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllComplexion(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Complexion>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.complexionRepository.createQueryBuilder('tbl_complexion');
    if (search) {
      qb.andWhere(
        '(tbl_complexion.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      .orderBy(`tbl_complexion.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getMemberLocationDetails(
    memberId: number
  ): Promise<any> {
    const preference = await this.memberResidenceRepository.findOne({
      where: {
        memberId,
      },
    });

    if (!preference) {
      return {
        data: null,
        message: 'No partner preference found',
      };
    }

    // Transform response for frontend
    const data = {
      id: preference.id,
      memberId: preference.memberId,
      citizenshipId: preference.citizenshipId,
      // currentResidence: preference.currentResidence,
      isAbroad: preference.isAbroad,
      // isNri: preference.isNri,
      isSameAsPermanent: preference.isSameAsPermanent,
      isReadyToRelocate: preference.isReadyToRelocate,
      permanentCityId: preference.permanentCityId,
      permanentCountryId: preference.permanentCountryId,
      permanentStateId: preference.permanentStateId,
      presentCityId: preference.presentCityId,
      presentCountryId: preference.presentCountryId,
      presentStateId: preference.presentStateId,
      visaStatusId: preference.visaStatusId,
      // visaTypeId: preference.visaTypeId
    };

    return {
      data,
    };
  }

  async getMemberEducationProfession(
    memberId: string
  ): Promise<any> {
    const preference = await this.memberEducationProfessionRepository.findOne({
      where: {
        memberId,
      },
    });

    if (!preference) {
      return {
        data: null,
        message: 'No partner preference found',
      };
    }

    // Transform response for frontend
    const data = {
      id: preference.id,
      memberId: preference.memberId,
      highestEducationId: preference.highestEducationId,
      highestEducationOther: preference.highestEducationOther,
      specificationId: preference.specificationId,
      specificationOther: preference.specificationOther,
      employmentTypeId: preference.employmentTypeId,
      occupationId: preference.occupationId,
      businessTypeId: preference.businessTypeId,
      businessLocation: preference.businessLocation,
      designation: preference.designation,
      companyName: preference.companyName,
      jobTitle: preference.jobTitle,
      workModeId: preference.workModeId,
      workLocation: preference.workLocation,
      annualIncomeId: preference.annualIncomeId,
      totalWealthId: preference.totalWealthId,
    };

    return {
      data,
    };
  }

  async getMemberRegistration(
    InquiryId: number
  ): Promise<any> {
    // memberInquiryRepository
    let id = InquiryId
    const temp = await this.memberInquiryRepository.findOne({
      where: {
        id,
      },
    });
    if (!temp) {
      return {
        data: null,
        message: 'No partner preference found',
      };
    }
    id = temp.member_id
    const preference = await this.memberRepository.findOne({
      where: {
        id,
      },
    });

    if (!preference) {
      return {
        data: null,
        message: 'No partner preference found',
      };
    }

    // Transform response for frontend
    const data = {
      id: preference.id,
      memberId: preference.id,
      mobile_no: preference.mobile_no,
      email: preference.email,
      profile_for: preference.profile_for,
      gender: preference.gender,
      first_name: preference.first_name,
      middle_name: preference.middle_name,
      last_name: preference.last_name,
      date_of_birth: preference.date_of_birth,
      field_password: preference.field_password,
      field_hash_password: preference.field_hash_password,
    };

    return {
      data,
    };
  }

  async getMemberReligionProfile(
    member_id: number
  ): Promise<any> {
    const preference = await this.memberReligionRepository.findOne({
      where: {
        member_id,
      },
    });

    if (!preference) {
      return {
        data: null,
        message: 'No partner preference found',
      };
    }
    // member_id = preference.member_id;
    // const temp = await this.memberInquiryRepository.findOne({
    //   where: {
    //     member_id,
    //   },
    // });
    // if (!temp) {
    //   return {
    //     data: null,
    //     message: 'No partner preference found',
    //   };
    // }
    // let inquiry_member = temp.id

    // Transform response for frontend
    const data = {
      id: preference.id,
      member_id: preference.member_id,
      // inquiry_member: inquiry_member,
      religion_id: preference.religion_id,
      caste_id: preference.caste_id,
      sub_caste_id: preference.sub_caste_id,
      sub_sub_caste_id: preference.sub_sub_caste_id,
      mother_tongue_id: preference.mother_tongue_id,
    };

    return {
      data,
    };
  }

  async getMemberPersonalBasic(
    memberId: number
  ): Promise<any> {
    const preference = await this.memberPersonalBasicRepository.findOne({
      where: {
        memberId,
      },
    });

    if (!preference) {
      return {
        data: null,
        message: 'No partner preference found',
      };
    }

    let city_id = preference.birthPlaceId
    const city = await this.cityRepository.findOne({
      where: {
        city_id,
      },
    });
    if (!city) {
      return {
        data: null,
        message: 'No partner preference found',
      };
    }

    // Transform response for frontend
    const data = {
      id: preference.id,
      memberId: preference.memberId,
      heightId: preference.heightId,
      bloodGroupId: preference.bloodGroupId,
      maritalStatusId: preference.maritalStatusId,
      haveChildId: preference.haveChildId,
      numberOfChildId: preference.numberOfChildId,
      birthPlaceId: preference.birthPlaceId,
      birthPlaceName: city.name,
      birthTime: preference.birthTime,
      hasDisability: preference.hasDisability,
      disabilityDetails: preference.disabilityDetails,
    };

    return {
      data,
    };
  }

  async getMemberPartnerPreference(
    memberId: number
  ): Promise<any> {
    const preference = await this.memberMemberPartnerPreference.findOne({
      where: {
        memberId,
      },
    });

    if (!preference) {
      return {
        data: null,
        message: 'No partner preference found',
      };
    }

    // Transform response for frontend
    const data = {
      id: preference.id,
      memberId: preference.memberId,
      minAge: preference.minAge,
      maxAge: preference.maxAge,
      minHeightId: preference.minHeightId,
      maxHeightId: preference.maxHeightId,
      minIncomeId: preference.minIncomeId,
      maxIncomeId: preference.maxIncomeId,
      minWealthId: preference.minWealthId,
      maxWealthId: preference.maxWealthId,
      religionIds: preference.religionIds,
      casteIds: preference.casteIds,
      motherTongueIds: preference.motherTongueIds,
      maritalStatusIds: preference.maritalStatusIds,
      educationIds: preference.educationIds,
      occupationIds: preference.occupationIds,
      countryIds: preference.countryIds,
      stateIds: preference.stateIds,
      cityIds: preference.cityIds,
    };

    return {
      data,
    };
  }

  async getMemberGalleryPhotos(
    memberId: number, query , type1
  ): Promise<PaginatedResponse<any>> {
    const limit = 100;

    const [photos, total] = await this.memberPhotoRepository.findAndCount({
      where: {
        memberId,
        type: type1,
      },
      order: { createdAt: 'DESC' },
      take: limit,
    });

    // Transform response for frontend
    const data = photos.map((photo) => ({
      id: photo.id,
      memberId: photo.memberId,
      type: photo.type,
      image: photo.image, // IMPORTANT: keep relative path
      createdAt: photo.createdAt,
    }));

    return {
      data,
      meta: {
        page: 1,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };
  }

  async getAllAnnualIncomeRange(query: MemberGetsQueryDto,): Promise<PaginatedResponse<AnnualIncomeRange>> {
    const { search, sortBy = 'id', sortOrder = 'ASC', } = query;
    const qb = this.annualIncomeRangeRepository.createQueryBuilder('incomerange');
    if (search) {
      qb.andWhere(
        '(incomerange.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`incomerange.${sortBy}`, sortOrder as 'ASC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllWorkMode(query: MemberGetsQueryDto,): Promise<PaginatedResponse<WorkMode>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.workModeRepository.createQueryBuilder('work-mode');
    if (search) {
      qb.andWhere(
        '(work-mode.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      .orderBy(`work-mode.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllWealth(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Wealth>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.wealthRepository.createQueryBuilder('work-mode');
    if (search) {
      qb.andWhere(
        '(work-mode.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`work-mode.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllWealthRange(query: MemberGetsQueryDto,): Promise<PaginatedResponse<WealthRange>> {
    // wealthRangeRepository
    // WealthRange
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.wealthRangeRepository.createQueryBuilder('wealth');
    if (search) {
      qb.andWhere(
        '(wealth.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`wealth.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllVisaType(query: MemberGetsQueryDto,): Promise<PaginatedResponse<VisaType>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.VisaTypeRepository.createQueryBuilder('work-mode');
    if (search) {
      qb.andWhere(
        '(work-mode.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      .orderBy(`work-mode.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllVisaStatus(query: MemberGetsQueryDto,): Promise<PaginatedResponse<VisaStatus>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.VisaStatusRepository.createQueryBuilder('work-mode');
    if (search) {
      qb.andWhere(
        '(work-mode.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      .orderBy(`work-mode.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllEmploymentType(query: MemberGetsQueryDto,): Promise<PaginatedResponse<EmploymentType>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.employmentTypeRepository.createQueryBuilder('employment-type');
    if (search) {
      qb.andWhere(
        '(employment-type.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`employment-type.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllBusinessType(query: MemberGetsQueryDto,): Promise<PaginatedResponse<BusinessType>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.businessTypeRepository.createQueryBuilder('business-type');
    if (search) {
      qb.andWhere(
        '(business-type.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      .orderBy(`business-type.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllAnnualIncome(query: MemberGetsQueryDto,): Promise<PaginatedResponse<AnnualIncome>> {
    const { search, sortBy = 'id', sortOrder = 'ASC', } = query;
    const qb = this.annualIncomeRepository.createQueryBuilder('annual-income');
    if (search) {
      qb.andWhere(
        '(annual-income.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`annual-income.${sortBy}`, sortOrder as 'ASC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllEducation(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Education>> {

    const { search, sortBy = 'id', sortOrder = 'DESC' } = query;

    const qb = this.educationRepository
      .createQueryBuilder('edu')
      .leftJoinAndSelect('edu.educationGroup', 'group');

    if (search) {
    qb.andWhere(
      '(edu.name LIKE :search OR group.name LIKE :search)',
      { search: `%${search}%` },
    );
    }

    const total = await qb.getCount();

    const data = await qb
      // .orderBy(`edu.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: {
        page: 1,
        limit: 100,
        total,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };
  }

  async getAllSpecialization(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Specialization>> {

    const { search, sortBy = 'id', sortOrder = 'DESC' } = query;

    const qb = this.specializationRepository
      .createQueryBuilder('specialization')
      .leftJoinAndSelect('specialization.specializationGroup', 'group');

    if (search) {
    qb.andWhere(
      '(specialization.name LIKE :search OR group.name LIKE :search)',
      { search: `%${search}%` },
    );
    }

    const total = await qb.getCount();

    const data = await qb
      // .orderBy(`specialization.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: {
        page: 1,
        limit: 100,
        total,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };
  }

  async getAllOccupation(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Occupation>> {
    const { search, sortBy = 'id', sortOrder = 'DESC' } = query;
    const qb = this.occupationRepository
      .createQueryBuilder('occupation')
      .leftJoinAndSelect('occupation.occupationGroup', 'group');

    if (search) {
      qb.andWhere(
        '(occupation.name LIKE :search OR group.name LIKE :search)',
        { search: `%${search}%` },
      );
    }

    const total = await qb.getCount();

    const data = await qb
      // .orderBy(`occupation.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: {
        page: 1,
        limit: 100,
        total,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };
  }

  async getAllOnBehalf(query: MemberGetsQueryDto,): Promise<PaginatedResponse<OnBehalf>> {
    const { search, sortBy = 'id', sortOrder = 'DESC', } = query;
    const qb = this.onBehalfRepository.createQueryBuilder('tbl_on_behalf');
    if (search) {
      qb.andWhere(
        '(tbl_on_behalf.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      .orderBy(`tbl_on_behalf.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllLanguage(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Language>> {
    const { search, sortBy = 'id', sortOrder = 'ASC', } = query;
    const qb = this.languageRepository.createQueryBuilder('language');
    if (search) {
      qb.andWhere(
        '(language.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`language.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllHeight(query: MemberGetsQueryDto,): Promise<PaginatedResponse<Height>> {
    const { search, sortBy = 'id', sortOrder = 'ASC', } = query;
    const qb = this.heightRepository.createQueryBuilder('height');
    if (search) {
      
      qb.andWhere(
        '(height.ft_value LIKE :search OR height.cm_value LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`language.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllBloodGroup(query: MemberGetsQueryDto,): Promise<PaginatedResponse<BloodGroup>> {
    const { search, sortBy = 'id', sortOrder = 'ASC', } = query;
    const qb = this.bloodGroupRepository.createQueryBuilder('bloodgroup');
    if (search) {
      qb.andWhere(
        '(bloodgroup.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      .orderBy(`bloodgroup.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllMaritalStatus(query: MemberGetsQueryDto,): Promise<PaginatedResponse<MaritalStatus>> {
    const { search, sortBy = 'id', sortOrder = 'ASC', } = query;
    const qb = this.maritalStatusRepository.createQueryBuilder('maritalstatus');
    if (search) {
      qb.andWhere(
        '(maritalstatus.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`language.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllHaveChilds(query: MemberGetsQueryDto,): Promise<PaginatedResponse<HaveChilds>> {
    const { search, sortBy = 'id', sortOrder = 'ASC', } = query;
    const qb = this.haveChildsRepository.createQueryBuilder('havechilds');
    if (search) {
      qb.andWhere(
        '(havechilds.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`language.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllNoOfChild(query: MemberGetsQueryDto,): Promise<PaginatedResponse<NoOfChild>> {
    const { search, sortBy = 'id', sortOrder = 'ASC', } = query;
    const qb = this.noOfChildRepository.createQueryBuilder('noofchild');
    if (search) {
      qb.andWhere(
        '(noofchild.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    const total = await qb.getCount();
    const data = await qb
      // .orderBy(`language.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllCity(query: MemberGetsQueryDto,): Promise<PaginatedResponse<City>> {
    const { search, sortBy = 'id', sortOrder = 'ASC', } = query;
    const limit = 50;
    const qb = this.cityRepository.createQueryBuilder('city');
    qb.select([
      'city.city_id',
      'city.name',
    ]);
    if (search) {
      qb.andWhere(
        '(city.name LIKE :search)',
        { search: `%${search}%` },
      );
    }
    // const total = await qb.getCount();
    const data = await qb
      // .orderBy(`language.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .take(limit)
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total: 0, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getStatesByCountry(
    countryId: number,
    query: MemberGetsQueryDto = {},
  ): Promise<PaginatedResponse<State>> {
    const { search } = query;
    const limit = 100; // or take from query later

    const qb = this.stateRepository.createQueryBuilder('state');

    qb.select([
      'state.state_id AS stateId',
      'state.name',
      // 'state.name_hi AS nameHi',
      // 'state.name_mr AS nameMr',
      // 'state.country_id AS countryId',
    ]);

    qb.where('state.country_id = :countryId', { countryId });

    if (search?.trim()) {
      qb.andWhere(
        '(state.name LIKE :search OR state.name_hi LIKE :search OR state.name_mr LIKE :search)',
        { search: `%${search.trim()}%` },
      );
    }

    qb.orderBy('state.name', 'ASC');

    const data = await qb.take(limit).getRawMany();

    // You can also do .getMany() if you want hydrated entities
    // const data = await qb.take(limit).getMany();

    return {
      data,
      meta: {
        page: 1,
        limit,
        total: 0,           // ← add .getCount() later if needed
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };
  }

  // ───────────────────────────────────────────────
  //  Get cities of a selected state
  // ───────────────────────────────────────────────
  async getCitiesByState(
    stateId: number,
    query: MemberGetsQueryDto = {},
  ): Promise<PaginatedResponse<City>> {
    const { search } = query;
    const limit = 100;

    const qb = this.cityRepository.createQueryBuilder('city');

    qb.select([
      'city.city_id AS cityId',
      'city.name',
      // 'city.name_hi AS nameHi',
      // 'city.name_mr AS nameMr',
      // 'city.state_id AS stateId',
      // 'city.isFavourite',
    ]);

    qb.where('city.state_id = :stateId', { stateId });

    if (search?.trim()) {
      qb.andWhere(
        '(city.name LIKE :search OR city.name_hi LIKE :search OR city.name_mr LIKE :search)',
        { search: `%${search.trim()}%` },
      );
    }

    qb.orderBy('city.name', 'ASC');

    const data = await qb.take(limit).getRawMany();

    // Alternative (if you prefer full entities):
    // const data = await qb.take(limit).getMany();

    return {
      data,
      meta: {
        page: 1,
        limit,
        total: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };
  }

  // Bonus: Optional – get all countries (similar style)
  async getAllCountries(
    query: MemberGetsQueryDto = {},
  ): Promise<PaginatedResponse<Country>> {
    const { search } = query;
    const limit = 100;

    const qb = this.countryRepository.createQueryBuilder('country');

    qb.select([
      'country.country_id AS countryId',
      'country.name',
      'country.name_hi AS nameHi',
      'country.name_mr AS nameMr',
      'country.sortname',
      'country.phonecode',
    ]);

    if (search?.trim()) {
      qb.where(
        '(country.name LIKE :search OR country.name_hi LIKE :search OR country.name_mr LIKE :search)',
        { search: `%${search.trim()}%` },
      );
    }

    qb.orderBy('country.name', 'ASC');

    const data = await qb.take(limit).getRawMany();

    return {
      data,
      meta: {
        page: 1,
        limit,
        total: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };
  }

  async getAllReligions(query: MemberGetsQueryDto): Promise<PaginatedResponse<Religion>> {
    const { 
      search, 
      sortBy = 'display_order', 
      sortOrder = 'ASC',
    } = query;
    const qb = this.religionRepository.createQueryBuilder('religion');
    // Apply search filter
    if (search) {
      qb.andWhere(
        '(religion.name LIKE :search OR religion.code LIKE :search)',
        { search: `%${search}%` }
      );
    }
    // Filter only active religions
    qb.andWhere('religion.isActive = :isActive', { isActive: 1 });
    // Get total count
    const total = await qb.getCount();
    // Get data with sorting
    const data = await qb
      // .orderBy(`religion.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getAllCastes(query: CasteResponseDto): Promise<PaginatedResponse<Caste>> {
    const { 
      search, 
      sortBy = 'display_order', 
      sortOrder = 'DESC',
      religionId,
      parentId,
      hierarchyLevel,
    } = query;

    const qb = this.casteRepository.createQueryBuilder('caste');

    // Apply filters
    if (search) {
      qb.andWhere(
        '(caste.name LIKE :search OR caste.code LIKE :search)',
        { search: `%${search}%` }
      );
    }

    if (religionId) {
      qb.andWhere('caste.religionId = :religionId', { religionId });
    }

    if (parentId !== undefined) {
      if (parentId === 0) {
        // Get main castes (parent_id is NULL)
        qb.andWhere('caste.parentId IS NULL');
      } else {
        qb.andWhere('caste.parentId = :parentId', { parentId });
      }
    }

    if (hierarchyLevel) {
      qb.andWhere('caste.hierarchyLevel = :hierarchyLevel', { hierarchyLevel });
    }

    // Filter only active castes
    qb.andWhere('caste.isActive = :isActive', { isActive: 1 });

    // Get total count
    const total = await qb.getCount();
    
    // Get data with sorting
    const data = await qb
      .orderBy(`caste.${sortBy}`, sortOrder as 'ASC' | 'DESC')
      .addOrderBy('caste.name', 'ASC')
      .getMany();

    return {
      data,
      meta: { page: 1, limit: 100, total, totalPages: 0, hasNextPage: false, hasPreviousPage: false, },
    };
  }

  async getMainCastes(religionId: number, query: CasteResponseDto): Promise<PaginatedResponse<Caste>> {
    return this.getAllCastes({
      ...query,
      religionId,
      parentId: 0,
      hierarchyLevel: 1
    });
  }

  async getSubCastes(parentId: number, query: CasteResponseDto): Promise<PaginatedResponse<Caste>> {
    return this.getAllCastes({
      ...query,
      parentId,
      hierarchyLevel: 2
    });
  }

  async getSubSubCastes(parentId: number, query: CasteResponseDto): Promise<PaginatedResponse<Caste>> {
    return this.getAllCastes({
      ...query,
      parentId,
      hierarchyLevel: 3
    });
  }

  async findCasteHierarchy(religionId: number, casteId: number): Promise<any> {
    const caste = await this.casteRepository.findOne({
      where: { id: casteId, religionId, isActive: 1 }
    });

    if (!caste) {
      throw new NotFoundException('Caste not found');
    }

    const subCastes = await this.getAllCastes({
      parentId: casteId,
      hierarchyLevel: 2,
      limit: 1000
    });

    const subSubCastes: Caste[] = [];

    if (subCastes.data.length > 0) {
      for (const subCaste of subCastes.data) {
        const subs = await this.getAllCastes({
          parentId: subCaste.id,
          hierarchyLevel: 3,
          limit: 1000
        });
        subSubCastes.push(...subs.data);
      }
    }

    return {
      mainCaste: caste,
      subCastes: subCastes.data,
      subSubCastes
    };
  }

}

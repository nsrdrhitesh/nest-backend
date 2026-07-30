import { Controller, Get, Param, Query, ParseIntPipe } from '@nestjs/common';
import { MemberGetsService } from './member-gets.service';
import { Gender } from '../entities/personal/gender.entity';
import { Education } from '../entities/education/education.entity';
import { OnBehalf } from '../entities/member/on-behalf.entity';
import { MemberGetsQueryDto } from '../dto/member-gets-query.dto';
import { MemberQueryDto } from '../dto/member-query.dto';
import { CasteResponseDto } from '../dto/caste-response.dto';
import { PaginatedResponse } from '../../common/interfaces/paginated-response.interface';
import { Public } from '../../auth/decorators/public.decorator';
import { Religion } from '../entities/religion/religion.entity';
import { Language } from '../entities/personal/language.entity';
import { Height } from '../entities/personal/height.entity';
import { BloodGroup } from '../entities/personal/blood-group.entity';
import { MaritalStatus } from '../entities/personal/marital-status.entity';
import { City } from '../entities/location/city.entity';
import { HaveChilds } from '../entities/family/have-childs.entity';
import { Specialization } from '../entities/specialization/specialization.entity';
import { Occupation } from '../entities/career/occupation.entity';
import { WorkMode } from '../entities/career/work_mode.entity';
import { Wealth } from '../entities/career/wealth.entity';
import { EmploymentType } from '../entities/career/employment_type.entity';
import { BusinessType } from '../entities/career/business_type.entity';
import { AnnualIncome } from '../entities/career/annual_income.entity';
import { Country } from '../entities/location/country.entity';
import { State } from '../entities/location/state.entity';
import { VisaType } from '../entities/location/visa-type.entity';
import { VisaStatus } from '../entities/location/visa-status.entity';
import { AnnualIncomeRange } from '../entities/career/annual_income_range.entity';
import { MemberPartnerPreference } from '../entities/member/member-partner-preference.entity';
import { MemberResidence } from '../entities/member/member-residence.entity';
import { MemberEducationProfession } from '../entities/member/member-education-profession.entity';
import { MemberPersonalBasic } from '../entities/member/member-personal-basic.entity';
import { MemberReligionProfile } from '../entities/member/member-religion-profile.entity';
import { Member } from '../entities/member/member.entity';
import { InquiryMember } from '../entities/member/inquiry-member.entity';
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
import { PlanResponse } from '../dto/plan-response.dto';

@Controller('v1/member-get')
export class MemberGetsController {
  constructor(private readonly memberGetsService: MemberGetsService) {}

  // ============ GET Routes ============
  @Get()
  @Public()
  async findAll(@Query() query: MemberQueryDto): Promise<PaginatedResponse<Member>> {
    return this.memberGetsService.findAll(query);
  }

  @Get('detail/:id')
  @Public()
  async getMemberDetails(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PaginatedResponse<MemberResidence>> {
    return this.memberGetsService.getMemberDetails(id);
  }

  @Get('plans/:id')
  @Public()
  async getPlansForMember(@Param('id', ParseIntPipe) id: number): Promise<PlanResponse[]> {
    return this.memberGetsService.getPlansForMember(id);
  }

  @Get('gender')
  @Public()
  async getAllGender(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Gender>> {
    return this.memberGetsService.getAllGender(query);
  }

  @Get('complexion')
  @Public()
  async getAllComplexion(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Complexion>> {
    return this.memberGetsService.getAllComplexion(query);
  }

  @Get('living-with-parents')
  @Public()
  async getAllLivingWithParents(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<LivingWithParents>> {
    return this.memberGetsService.getAllLivingWithParents(query);
  }

  @Get('gotra')
  @Public()
  async getAllGotra(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Gotra>> {
    return this.memberGetsService.getAllGotra(query);
  }

  @Get('smoking-habits')
  @Public()
  async getAllSmokingHabits(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<SmokingHabits>> {
    return this.memberGetsService.getAllSmokingHabits(query);
  }

  @Get('dietary-habits')
  @Public()
  async getAllDietaryHabits(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<DietaryHabits>> {
    return this.memberGetsService.getAllDietaryHabits(query);
  }

  @Get('drinking-habits')
  @Public()
  async getAllDrinkingHabits(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<DrinkingHabits>> {
    return this.memberGetsService.getAllDrinkingHabits(query);
  }

  @Get('interests')
  @Public()
  async getAllInterests(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Interests>> {
    return this.memberGetsService.getAllInterests(query);
  }

  @Get('favourite-food')
  @Public()
  async getAllFavouriteFood(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<FavouriteFood>> {
    return this.memberGetsService.getAllFavouriteFood(query);
  }

  @Get('sports')
  @Public()
  async getAllSports(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Sports>> {
    return this.memberGetsService.getAllSports(query);
  }
  
  @Get('music')
  @Public()
  async getAllMusic(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Music>> {
    return this.memberGetsService.getAllMusic(query);
  }

  @Get('hobbies')
  @Public()
  async getAllHobbies(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Hobbies>> {
    return this.memberGetsService.getAllHobbies(query);
  }

  @Get('dress-style')
  @Public()
  async getAllDressStyle(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<DressStyle>> {
    return this.memberGetsService.getAllDressStyle(query);
  }


  @Get('family-status')
  @Public()
  async getAllFamilyStatus(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<FamilyStatus>> {
    return this.memberGetsService.getAllFamilyStatus(query);
  }

  @Get('family-assets')
  @Public()
  async getAllFamilyAssets(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<FamilyAssets>> {
    return this.memberGetsService.getAllFamilyAssets(query);
  }

  @Get('family-type')
  @Public()
  async getAllFamilyType(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<FamilyType>> {
    return this.memberGetsService.getAllFamilyType(query);
  }

  @Get('ras')
  @Public()
  async getAllRas(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Ras>> {
    return this.memberGetsService.getAllRas(query);
  }

  @Get('nadi')
  @Public()
  async getAllNadi(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Nadi>> {
    return this.memberGetsService.getAllNadi(query);
  }

  @Get('charan')
  @Public()
  async getAllCharan(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Charan>> {
    return this.memberGetsService.getAllCharan(query);
  }

  @Get('gan')
  @Public()
  async getAllGan(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Gan>> {
    return this.memberGetsService.getAllGan(query);
  }

  @Get('nakshtra')
  @Public()
  async getAllNakshtra(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Nakshtra>> {
    return this.memberGetsService.getAllNakshtra(query);
  }

  @Get('manglik')
  @Public()
  async getAllManglik(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Manglik>> {
    return this.memberGetsService.getAllManglik(query);
  }

  @Get('weight')
  @Public()
  async getAllWeight(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Weight>> {
    return this.memberGetsService.getAllWeight(query);
  }

  // 

  @Get('gallery/:id')
  @Public()
  async getMemberGalleryPhotos(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: MemberGetsQueryDto,
  ): Promise<PaginatedResponse<any>> {
    return this.memberGetsService.getMemberGalleryPhotos(id, query, 2);
  }

  @Get('profile-photo/:id')
  @Public()
  async getMemberProfilePhotos(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: MemberGetsQueryDto,
  ): Promise<PaginatedResponse<any>> {
    return this.memberGetsService.getMemberGalleryPhotos(id, query, 1);
  }

  @Get('member-registration/:id')
  @Public()
  async getMemberRegistration(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PaginatedResponse<Member>> {
    return this.memberGetsService.getMemberRegistration(id);
  }

  @Get('partner-preference/:id')
  @Public()
  async getMemberPartnerPreference(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PaginatedResponse<MemberPartnerPreference>> {
    return this.memberGetsService.getMemberPartnerPreference(id);
  }

  @Get('location/:id')
  @Public()
  async getMemberLocationDetails(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PaginatedResponse<MemberResidence>> {
    return this.memberGetsService.getMemberLocationDetails(id);
  }

  @Get('education-profession/:id')
  @Public()
  async getMemberEducationProfession(
    @Param('id', ParseIntPipe) id: string,
  ): Promise<PaginatedResponse<MemberEducationProfession>> {
    return this.memberGetsService.getMemberEducationProfession(id);
  }

  @Get('personal-basic/:id')
  @Public()
  async getMemberPersonalBasic(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PaginatedResponse<MemberPersonalBasic>> {
    return this.memberGetsService.getMemberPersonalBasic(id);
  }

  @Get('profile-religion/:id')
  @Public()
  async getMemberReligionProfile(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<PaginatedResponse<MemberReligionProfile>> {
    return this.memberGetsService.getMemberReligionProfile(id);
  }


  @Get('work-mode')
  @Public()
  async getAllWorkMode(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<WorkMode>> {
    return this.memberGetsService.getAllWorkMode(query);
  }

  @Get('wealth-range')
  @Public()
  async getAllWealthRange(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<WealthRange>> {
    return this.memberGetsService.getAllWealthRange(query);
  }

  @Get('wealth')
  @Public()
  async getAllWealth(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Wealth>> {
    return this.memberGetsService.getAllWealth(query);
  }

  @Get('annual-income-range')
  @Public()
  async getAllAnnualIncomeRange(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<AnnualIncomeRange>> {
    return this.memberGetsService.getAllAnnualIncomeRange(query);
  }

  @Get('visa-type')
  @Public()
  async getAllVisaType(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<VisaType>> {
    return this.memberGetsService.getAllVisaType(query);
  }

  @Get('visa-status')
  @Public()
  async getAllVisaStatus(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<VisaStatus>> {
    return this.memberGetsService.getAllVisaStatus(query);
  }

  @Get('employment-type')
  @Public()
  async getAllEmploymentType(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<EmploymentType>> {
    return this.memberGetsService.getAllEmploymentType(query);
  }

  @Get('business-type')
  @Public()
  async getAllBusinessType(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<BusinessType>> {
    return this.memberGetsService.getAllBusinessType(query);
  }

  @Get('annual-income')
  @Public()
  async getAllAnnualIncome(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<AnnualIncome>> {
    return this.memberGetsService.getAllAnnualIncome(query);
  }

  @Get('education')
  @Public()
  async getAllEducation(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Education>> {
    return this.memberGetsService.getAllEducation(query);
  }

  @Get('specialization')
  @Public()
  async getAllSpecialization(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Specialization>> {
    return this.memberGetsService.getAllSpecialization(query);
  }

  @Get('occupation')
  @Public()
  async getAllOccupation(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Occupation>> {
    return this.memberGetsService.getAllOccupation(query);
  }

  @Get('on-behalf')
  @Public()
  async getAllOnBehalf(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<OnBehalf>> {
    return this.memberGetsService.getAllOnBehalf(query);
  }

  @Get('language')
  @Public()
  async getAllLanguage(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Language>> {
    return this.memberGetsService.getAllLanguage(query);
  }

  @Get('height')
  @Public()
  async getAllHeight(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Height>> {
    return this.memberGetsService.getAllHeight(query);
  }

  @Get('blood-group')
  @Public()
  async getAllBloodGroup(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<BloodGroup>> {
    return this.memberGetsService.getAllBloodGroup(query);
  }

  @Get('marital-status')
  @Public()
  async getAllMaritalStatus(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<MaritalStatus>> {
    return this.memberGetsService.getAllMaritalStatus(query);
  }

  @Get('have-childs')
  @Public()
  async getAllHaveChilds(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<HaveChilds>> {
    return this.memberGetsService.getAllHaveChilds(query);
  }

  @Get('no-of-childs')
  @Public()
  async getAllNoOfChilds(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<HaveChilds>> {
    return this.memberGetsService.getAllNoOfChild(query);
  }

  @Get('city')
  @Public()
  async getAllCity(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<City>> {
    return this.memberGetsService.getAllCity(query);
  }

  @Get('countries')
  @Public()
  async getAllCountries(
    @Query() query: MemberGetsQueryDto,
  ): Promise<PaginatedResponse<any>> {
    return this.memberGetsService.getAllCountries(query);
  }

  @Get('states/:countryId')
  @Public()
  async getStatesByCountry(
    @Param('countryId', ParseIntPipe) countryId: number,
    @Query() query: MemberGetsQueryDto,
  ): Promise<PaginatedResponse<any>> {
    return this.memberGetsService.getStatesByCountry(countryId, query);
  }

  @Get('cities/:stateId')
  @Public()
  async getCitiesByState(
    @Param('stateId', ParseIntPipe) stateId: number,
    @Query() query: MemberGetsQueryDto,
  ): Promise<PaginatedResponse<City>> {
    return this.memberGetsService.getCitiesByState(stateId, query);
  }

  @Get('religion')
  @Public()
  async getAllReligions(@Query() query: MemberGetsQueryDto): Promise<PaginatedResponse<Religion>> {
    return this.memberGetsService.getAllReligions(query);
  }

  @Get('castes')
  @Public()
  async getAllCastes(@Query() query: CasteResponseDto){
    return this.memberGetsService.getAllCastes(query);
    // return {
    //   success: true,
    //   ...result,
    //   message: 'Castes fetched successfully'
    // };
  }

  @Get('castes/religion/:religionId/main')
  @Public()
  async getMainCastes(
    @Param('religionId', ParseIntPipe) religionId: number,
    @Query() query: CasteResponseDto
  ) {
    return this.memberGetsService.getMainCastes(religionId, query);
  }

  @Get('castes/sub/:parentId')
  @Public()
  async getSubCastes(
    @Param('parentId', ParseIntPipe) parentId: number,
    @Query() query: CasteResponseDto
  ) {
    return this.memberGetsService.getSubCastes(parentId, query);
  }

  @Get('castes/sub-sub/:parentId')
  @Public()
  async getSubSubCastes(
    @Param('parentId', ParseIntPipe) parentId: number,
    @Query() query: CasteResponseDto
  ) {
    return this.memberGetsService.getSubSubCastes(parentId, query);
  }

  @Get('castes/hierarchy/:religionId/:casteId')
  @Public()
  async getCasteHierarchy(
    @Param('religionId', ParseIntPipe) religionId: number,
    @Param('casteId', ParseIntPipe) casteId: number
  ) {
    return this.memberGetsService.findCasteHierarchy(religionId, casteId);
  }

}
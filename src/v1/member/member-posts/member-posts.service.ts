import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateInquiryMemberDto } from '../dto/create-inquiry-member.dto';
import { InquiryMember } from '../entities/member/inquiry-member.entity';
import { Member } from '../entities/member/member.entity';
import { CreateMemberStep2Dto } from '../dto/create-member-step2.dto';
import { MemberReligionProfile } from '../entities/member/member-religion-profile.entity';
import { CreateMemberReligionProfileDto } from '../dto/create-member-religion.dto';
import { MemberPersonalBasic } from '../entities/member/member-personal-basic.entity';
import { MemberEducationProfession } from '../entities/member/member-education-profession.entity';
import { CreateMemberPersonalBasicDto } from '../dto/create-member-personal-basic.dto';
import { CreateMemberEducationProfessionDto } from '../dto/create-member-education-profession.dto';
import { MemberResidence } from '../entities/member/member-residence.entity';
import { CreateMemberResidenceDto } from '../dto/create-member-residence.dto';
import { PartnerPreferenceDto } from '../dto/create-member-partner-preference.dto';
import { MemberPartnerPreference } from '../entities/member/member-partner-preference.entity';
import { MemberAboutUs } from '../entities/member/member-about-us.entity';
import { MemberPhoto } from '../entities/member/member-photo.entity';
import { UploadPhotoDto } from '../dto/upload-photo.dto';
import { MemberPrivacySetting } from '../entities/member/member-privacy-setting.entity';
import { UpdatePrivacySettingsDto } from '../dto/update-privacy-settings.dto';
import { MemberLifestyle } from '../entities/member/member-lifestyle.entity';
import { CreateMemberLifestyleDto } from '../dto/create-member-lifestyle.dto';
import { MemberReligionDetail } from '../entities/member/member-religion-detail.entity';
import { CreateMemberReligionDto } from '../dto/create-member-religion-touch.dto';
import { MemberFamilyDetail } from '../entities/member/member-family-detail.entity';
import { CreateMemberFamilyDetailDto } from '../dto/create-member-family-detail.dto';
import { DeviceTypeFieldConfig } from '../entities/member/device-type-field-config.entity';
import { CreateDeviceTypeFieldDto } from '../dto/create-device-type-field.dto';
import { UpdateDeviceTypeFieldDto } from '../dto/update-device-type-field.dto';



import * as fs from 'fs';
import { join } from 'path';

import * as bcrypt from 'bcrypt';
import { UpdateMemberBasicDto } from '../dto/update-member-basic.dto';

@Injectable()
export class MemberPostsService {
  constructor(
    @InjectRepository(InquiryMember)
    private inquiryRepo: Repository<InquiryMember>,
    @InjectRepository(Member)
    private memberRepo: Repository<Member>,
    @InjectRepository(MemberReligionProfile)
    private readonly repo: Repository<MemberReligionProfile>,
    @InjectRepository(MemberPersonalBasic)
    private readonly personalBasicRepo: Repository<MemberPersonalBasic>,
    @InjectRepository(MemberEducationProfession)
    private readonly educationProfessionRepo: Repository<MemberEducationProfession>,
    @InjectRepository(MemberResidence)
    private memberResidenceRepository: Repository<MemberResidence>,
    @InjectRepository(MemberPartnerPreference)
    private partnerPreferenceRepo: Repository<MemberPartnerPreference>,
    @InjectRepository(MemberPhoto)
    private memberPhotoRepository: Repository<MemberPhoto>,
    @InjectRepository(MemberAboutUs)
    private memberAboutUsRepository: Repository<MemberAboutUs>,
    @InjectRepository(MemberPrivacySetting)
    private readonly privacyRepo: Repository<MemberPrivacySetting>,
    @InjectRepository(MemberLifestyle)
    private lifestyleRepo: Repository<MemberLifestyle>,
    @InjectRepository(MemberReligionDetail)
    private religionRepo: Repository<MemberReligionDetail>,
    @InjectRepository(MemberFamilyDetail)
    private familyDetailRepo: Repository<MemberFamilyDetail>,
    @InjectRepository(DeviceTypeFieldConfig)
    private deviceTypeFieldConfigRepository: Repository<DeviceTypeFieldConfig>,
  ) {}

  async createOrUpdate(data: CreateInquiryMemberDto) {

    const { mobile_no, email } = data;

    // Check in member table
    const memberMobile = await this.memberRepo.findOne({
      where: { mobile_no }
    });

    if (memberMobile) {
      throw new BadRequestException({
        field: "mobile_no",
        message: "Mobile number already exists"
      });
    }

    const memberEmail = await this.memberRepo.findOne({
      where: { email }
    });

    if (memberEmail) {
      throw new BadRequestException({
        field: "email",
        message: "Email already exists"
      });
    }

    // Check in inquiry table
    const existingInquiry = await this.inquiryRepo.findOne({
      where: {
        mobile_no,
        email
      }
    });

    let inquiry;

    if (existingInquiry) {

      existingInquiry.profile_for = data.profile_for;
      existingInquiry.gender = data.gender;

      inquiry = await this.inquiryRepo.save(existingInquiry);

    } else {

      const newInquiry = this.inquiryRepo.create(data);

      inquiry = await this.inquiryRepo.save(newInquiry);
    }

    return {
      success: true,
      id: inquiry.id,
      message: "Inquiry saved successfully"
    };
  }

  async createMemberStep2(data: CreateMemberStep2Dto) {

    const inquiry = await this.inquiryRepo.findOne({
      where: { id: data.table_inquiry_id }
    });

    if (!inquiry) {
      throw new BadRequestException("Inquiry record not found");
    }

    // Check member already created
    if (inquiry.member_id && inquiry.member_id !== 0) {
      throw new BadRequestException("Member already created");
    }

    // Hash password
    const hashPassword = await bcrypt.hash(data.password, 10);

    const member = this.memberRepo.create({

      mobile_no: inquiry.mobile_no,
      email: inquiry.email,
      profile_for: inquiry.profile_for,
      gender: inquiry.gender,

      first_name: data.firstName,
      middle_name: data.middleName,
      last_name: data.lastName,
      date_of_birth: data.dateOfBirth,

      field_password: data.password,
      field_hash_password: hashPassword

    });

    const savedMember = await this.memberRepo.save(member);

    // Update inquiry table
    inquiry.member_id = savedMember.id;

    await this.inquiryRepo.save(inquiry);

    return {
      success: true,
      member_id: savedMember.id,
      message: "Member created successfully"
    };

  }

  async updateMemberBasic(dto: UpdateMemberBasicDto) {
    const { member_id, mobile_no, email, password, profile_for, gender, ...personalData } = dto;

    // 1. Find existing member
    const member = await this.memberRepo.findOne({ where: { id: member_id } });
    if (!member) {
      throw new NotFoundException('Member not found 001');
    }

    // 2. Check uniqueness for mobile (excluding current member)
    if (mobile_no !== member.mobile_no) {
      const mobileExists = await this.memberRepo.findOne({
        where: { mobile_no },
      });
      if (mobileExists) {
        throw new BadRequestException({
          field: 'mobile_no',
          message: 'Mobile number already exists',
        });
      }
    }

    // 3. Check uniqueness for email (excluding current member)
    if (email !== member.email) {
      const emailExists = await this.memberRepo.findOne({
        where: { email },
      });
      if (emailExists) {
        throw new BadRequestException({
          field: 'email',
          message: 'Email already exists',
        });
      }
    }

    // 4. Find linked inquiry record
    const inquiry = await this.inquiryRepo.findOne({
      where: { member_id: member.id },
    });
    if (!inquiry) {
      throw new NotFoundException('Associated inquiry record not found');
    }

    // 5. Update member fields
    member.mobile_no = mobile_no;
    member.email = email;
    member.first_name = personalData.first_name;
    member.middle_name = personalData.middle_name || '';
    member.last_name = personalData.last_name;
    member.date_of_birth = personalData.date_of_birth;
    member.gender = gender;
    member.profile_for = profile_for || 0;

    // If password provided, hash and update
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      member.field_hash_password = hashedPassword;
      member.field_password = password; // store plain if needed (optional)
    }

    const updatedMember = await this.memberRepo.save(member);
    console.log('Updated Member 001:', profile_for);
    // 6. Update inquiry record (profile_for and gender)
    inquiry.profile_for = profile_for || 0;
    inquiry.gender = gender;
    await this.inquiryRepo.save(inquiry);

    const aboutUs = await this.memberAboutUsRepository.findOne({
      where: { memberId: member.id },
    });
    if (aboutUs) {
      aboutUs.introduction = personalData.introduction || aboutUs.introduction;
      await this.memberAboutUsRepository.save(aboutUs);
    }

    return {
      success: true,
      message: 'Basic information updated successfully',
      data: {
        member_id: updatedMember.id,
        first_name: updatedMember.first_name,
        last_name: updatedMember.last_name,
        email: updatedMember.email,
        mobile_no: updatedMember.mobile_no,
      },
    };
  }

  async createOrUpdatePrivacySettings(
    dto: UpdatePrivacySettingsDto,
  ): Promise<MemberPrivacySetting> {
    // const { platform_id, member_id, ...rest } = dto;
    const { memberId, ...rest } = dto;

    // Prepare data to update/create
    const privacyData: Partial<MemberPrivacySetting> = {
      // platformId: platform_id,
      memberId: memberId,
    };

    if (rest.album_privacy !== undefined)
      privacyData.albumPrivacy = rest.album_privacy;
    if (rest.profile_visibility !== undefined)
      privacyData.profileVisibility = rest.profile_visibility;
    if (rest.profile_picture_visibility !== undefined)
      privacyData.profilePictureVisibility = rest.profile_picture_visibility;
    if (rest.contact_number_visibility !== undefined)
      privacyData.contactNumberVisibility = rest.contact_number_visibility;
    if (rest.which_contact_number_visibility !== undefined)
      privacyData.whichContactNumberVisibility = rest.which_contact_number_visibility;
    if (rest.video_call_setting !== undefined)
      privacyData.videoCallSetting = rest.video_call_setting;
    if (rest.show_in_search_results !== undefined)
      privacyData.showInSearchResults = rest.show_in_search_results;
    if (rest.show_online_status !== undefined)
      privacyData.showOnlineStatus = rest.show_online_status;

    // Check if record exists for this platform + member
    const existing = await this.privacyRepo.findOne({
      where: {
        // platformId: platform_id,
        memberId: memberId,
      },
    });

    if (existing) {
      // Merge and save
      const updated = this.privacyRepo.merge(existing, privacyData);
      return this.privacyRepo.save(updated);
    } else {
      // Create new
      const newRecord = this.privacyRepo.create(privacyData);
      return this.privacyRepo.save(newRecord);
    }
  }

  async createOrUpdateFamilyDetail(dto: CreateMemberFamilyDetailDto): Promise<MemberFamilyDetail> {
    const { member_id, family_assets_ids, ...rest } = dto;

    // Prepare entity data
    const familyData: Partial<MemberFamilyDetail> = {
      memberId: member_id,
      familyAssetsIds: family_assets_ids ? family_assets_ids.join(',') : '[]',
    };

    // Map snake_case fields to camelCase entity fields
    if (rest.father_name !== undefined) familyData.fatherName = rest.father_name;
    if (rest.mother_name !== undefined) familyData.motherName = rest.mother_name;
    if (rest.manglik_status_id !== undefined) familyData.manglikStatusId = rest.manglik_status_id;
    if (rest.father_occupation_id !== undefined) familyData.fatherOccupationId = rest.father_occupation_id;
    if (rest.mother_occupation_id !== undefined) familyData.motherOccupationId = rest.mother_occupation_id;
    if (rest.number_of_brothers_id !== undefined) familyData.numberOfBrothersId = rest.number_of_brothers_id;
    if (rest.number_of_married_brothers_id !== undefined) familyData.numberOfMarriedBrothersId = rest.number_of_married_brothers_id;
    if (rest.number_of_sisters_id !== undefined) familyData.numberOfSistersId = rest.number_of_sisters_id;
    if (rest.number_of_married_sisters_id !== undefined) familyData.numberOfMarriedSistersId = rest.number_of_married_sisters_id;
    if (rest.mobile_no !== undefined) familyData.mobileNo = rest.mobile_no;
    if (rest.parents_mobile_no !== undefined) familyData.parentsMobileNo = rest.parents_mobile_no;
    if (rest.family_type_id !== undefined) familyData.familyTypeId = rest.family_type_id;
    if (rest.living_with_parents_id !== undefined) familyData.livingWithParentsId = rest.living_with_parents_id;
    if (rest.family_status_id !== undefined) familyData.familyStatusId = rest.family_status_id;

    // Check if record exists
    const existing = await this.familyDetailRepo.findOne({
      where: { memberId: member_id }
    });

    if (existing) {
      const updated = this.familyDetailRepo.merge(existing, familyData);
      return await this.familyDetailRepo.save(updated);
    } else {
      const newRecord = this.familyDetailRepo.create(familyData);
      return await this.familyDetailRepo.save(newRecord);
    }
  }

  async createOrUpdateReligionTouch(dto: CreateMemberReligionDto): Promise<MemberReligionDetail> {
    const { memberId, ...rest } = dto;

    // Prepare entity data (map camelCase from DTO to entity fields)
    const religionData: Partial<MemberReligionDetail> = {
      memberId: memberId,
      manglikStatusId: rest.manglikStatusId ?? null,
      rasId: rest.rasId ?? null,
      nakshtraId: rest.nakshtraId ?? null,
      ganId: rest.ganId ?? null,
      charanId: rest.charanId ?? null,
      nadiId: rest.nadiId ?? null,
      gotraId: rest.gotraId ?? null,
    };

    // Check if record exists for this member
    const existing = await this.religionRepo.findOne({
      where: { memberId: memberId },
    });

    if (existing) {
      // Merge updates into existing entity
      const updated = this.religionRepo.merge(existing, religionData);
      return this.religionRepo.save(updated);
    } else {
      // Create new record
      const newRecord = this.religionRepo.create(religionData);
      return this.religionRepo.save(newRecord);
    }
  }

  async createOrUpdateLifestyle(
    dto: CreateMemberLifestyleDto,
  ): Promise<MemberLifestyle> {
    const {
      memberId,
      dietary_habit_id,
      smoking_habit_id,
      drinking_habit_id,
      mother_tongue_id,
      languages_known_ids,
      hobbies_ids,
      interests_ids,
      dress_style_ids,
      sports_ids,
      favourite_music_ids,
      favourite_food_ids,
    } = dto;

    // Build entity data
    const lifestyleData: Partial<MemberLifestyle> = {
      memberId: memberId,
      dietaryHabitId: dietary_habit_id ?? 0,
      smokingHabitId: smoking_habit_id ?? 0,
      drinkingHabitId: drinking_habit_id ?? 0,
      motherTongueId: mother_tongue_id ?? 0,
      languagesKnownIds: languages_known_ids ?? [],
      hobbiesIds: hobbies_ids ?? [],
      interestsIds: interests_ids ?? [],
      dressStyleIds: dress_style_ids ?? [],
      sportsIds: sports_ids ?? [],
      favouriteMusicIds: favourite_music_ids ?? [],
      favouriteFoodIds: favourite_food_ids ?? [],
    };

    // Check if record exists
    const existing = await this.lifestyleRepo.findOne({
      where: { memberId: memberId },
    });

    if (existing) {
      // Merge and save
      const merged = this.lifestyleRepo.merge(existing, lifestyleData);
      return await this.lifestyleRepo.save(merged);
    } else {
      // Create new
      const newRecord = this.lifestyleRepo.create(lifestyleData);
      return await this.lifestyleRepo.save(newRecord);
    }
  }

  async createOrUpdateReligion(dto: CreateMemberReligionProfileDto): Promise<MemberReligionProfile> {
    const existing = await this.repo.findOne({
      where: { member_id: dto.member_id },
    });

    if (existing) {
      // Update (your frontend might call this on "save & continue" even if exists)
      await this.repo.update(existing.id, {
        ...dto,
        // caste_id etc. will use provided value or keep 0 if not sent
      });

      return this.repo.findOneOrFail({ where: { id: existing.id } });
    }

    // Create new
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  // Optional: separate find method
  async findByMemberId(memberId: number): Promise<MemberReligionProfile | null> {
    return this.repo.findOne({ where: { member_id: memberId } });
  }

  async createOrUpdatePersonalBasic(createPersonalBasicDto: CreateMemberPersonalBasicDto): Promise<MemberPersonalBasic> {
    const { member_id, has_disability, disability_details, ...rest } = createPersonalBasicDto;
  
    // Convert has_disability to number (1 or 0)
    let hasDisabilityValue: number;
    
    if (typeof has_disability === 'string') {
      hasDisabilityValue = has_disability === 'yes' ? 1 : 0;
    } else {
      hasDisabilityValue = has_disability; // It's already a number (1 or 0)
    }
  
    // Transform the DTO to entity format
    const personalBasicData: Partial<MemberPersonalBasic> = {
      memberId: member_id,
      hasDisability: hasDisabilityValue,
      disabilityDetails: hasDisabilityValue === 1 ? disability_details : '',
    };

    if (rest.height_id !== undefined)
      personalBasicData.heightId = rest.height_id;

    if (rest.weight_id !== undefined)
      personalBasicData.weightId = rest.weight_id;

    if (rest.blood_group_id !== undefined)
      personalBasicData.bloodGroupId = rest.blood_group_id;

    if (rest.complexion_id !== undefined)
      personalBasicData.complexionId = rest.complexion_id;

    if (rest.lens !== undefined)
      personalBasicData.lens = rest.lens;

    if (rest.spectacles !== undefined)
      personalBasicData.spectacles = rest.spectacles;

    if (rest.marital_status_id !== undefined)
      personalBasicData.maritalStatusId = rest.marital_status_id;

    if (rest.have_child_id !== undefined)
      personalBasicData.haveChildId = rest.have_child_id;

    if (rest.number_of_child_id !== undefined)
      personalBasicData.numberOfChildId = rest.number_of_child_id;

    if (rest.birth_place_id !== undefined)
      personalBasicData.birthPlaceId = rest.birth_place_id;

    if (rest.birth_time !== undefined)
      personalBasicData.birthTime = rest.birth_time;
  
    // Check if record exists
    const existingRecord = await this.personalBasicRepo.findOne({
      where: { memberId: member_id }
    });
  
    if (existingRecord) {
      const updatedRecord = this.personalBasicRepo.merge(
        existingRecord,
        personalBasicData
      );
      return await this.personalBasicRepo.save(updatedRecord);
    } else {
      const newRecord = this.personalBasicRepo.create(personalBasicData);
      return await this.personalBasicRepo.save(newRecord);
    }
  }

  // Create or Update Member Education & Profession Details (Step 5)
  async createOrUpdateEducationProfession(dto: CreateMemberEducationProfessionDto,): Promise<MemberEducationProfession> {
    const { 
      member_id,
      highest_education_id,
      highest_education_other,
      specification_id,
      specification_other,
      employment_type_id,
      occupation_id,
      business_type_id,
      business_location,
      designation,
      company_name,
      job_title,
      work_mode_id,
      work_location,
      annual_income_id,
    } = dto;

    // Check if member exists – use number directly (no String conversion)
    const memberExists = await this.memberRepo.findOne({
      where: { id: member_id }   // ← member_id is already number
    });

    if (!memberExists) {
      throw new NotFoundException(`Member with ID ${member_id} not found`);
    }

    // Check if education & profession record already exists – use number directly
    let existingRecord = await this.educationProfessionRepo.findOne({
      where: { memberId: String(member_id) }   // ← member_id is number, matches entity type
    });

    const educationData: Partial<MemberEducationProfession> = {
      memberId: String(dto.member_id),
      highestEducationId: dto.highest_education_id,
      highestEducationOther: dto.highest_education_other || null,
      specificationId: dto.specification_id,
      specificationOther: dto.specification_other || null,
      employmentTypeId: dto.employment_type_id,
      
      // Handle occupation - convert null/undefined to 0
      occupationId: dto.occupation_id !== null && dto.occupation_id !== undefined 
        ? dto.occupation_id 
        : 0,
      
      // Handle business fields
      businessTypeId: dto.business_type_id !== null && dto.business_type_id !== undefined 
        ? dto.business_type_id 
        : null,
      businessLocation: dto.business_location || null,
      
      // Handle salaried fields
      designation: dto.designation || null,
      companyName: dto.company_name || null,
      jobTitle: dto.job_title || null,
      
      // Handle work mode - convert null/undefined to 0
      workModeId: dto.work_mode_id !== null && dto.work_mode_id !== undefined 
        ? dto.work_mode_id 
        : 0,
      
      // Handle work location
      workLocation: dto.work_location || null,
      
      // Handle annual income - convert null/undefined to 0
      annualIncomeId: dto.annual_income_id !== null && dto.annual_income_id !== undefined 
        ? dto.annual_income_id 
        : 0,
      totalWealthId: dto.total_wealth_id !== null && dto.total_wealth_id !== undefined 
        ? dto.total_wealth_id 
        : 0,
    };

    if (existingRecord) {
      // Update existing record
      const updatedRecord = this.educationProfessionRepo.merge(
        existingRecord,
        educationData
      );
      return await this.educationProfessionRepo.save(updatedRecord);
    } else {
      // Create new record
      const newRecord = this.educationProfessionRepo.create(educationData);
      return await this.educationProfessionRepo.save(newRecord);
    }
  }

  async createOrUpdateResidence(createResidenceDto: CreateMemberResidenceDto): Promise<MemberResidence> {
    const { member_id, ...rest } = createResidenceDto;

    // Transform the DTO to entity format
    const residenceData: Partial<MemberResidence> = {
        memberId: member_id,
        citizenshipId: rest.citizenship_id,
        // currentResidence: rest.current_residence,
        isAbroad: rest.is_abroad,
        // isNri: rest.is_nri,
        isSameAsPermanent: rest.is_same_as_permanent,
        isReadyToRelocate: rest.is_ready_to_relocate,
        permanentCityId: rest.permanent_city_id,
        permanentCountryId: rest.permanent_country_id,
        permanentStateId: rest.permanent_state_id,
        presentCityId: rest.present_city_id,
        presentCountryId: rest.present_country_id,
        presentStateId: rest.present_state_id,
        visaStatusId: rest.visa_status_id,
        // visaTypeId: rest.visa_type_id,
    };

    // Remove undefined values
    Object.keys(residenceData).forEach(key => 
        residenceData[key] === undefined && delete residenceData[key]
    );

    // Check if record exists
    const existingRecord = await this.memberResidenceRepository.findOne({
        where: { memberId: member_id }
    });

    if (existingRecord) {
        const updatedRecord = this.memberResidenceRepository.merge(
            existingRecord,
            residenceData
        );
        return await this.memberResidenceRepository.save(updatedRecord);
    } else {
        const newRecord = this.memberResidenceRepository.create(residenceData);
        return await this.memberResidenceRepository.save(newRecord);
    }
  }

  // Add this method to your MemberPostsService class // service method
  async createOrUpdatePartnerPreference(
    dto: PartnerPreferenceDto,
  ): Promise<MemberPartnerPreference> {
    const {
      memberId,
      religionIds,
      casteIds = [],
      subCasteIds = [],
      motherTongueIds,
      minAge,
      maxAge,
      manglikStatusId,
      minHeightId,
      maxHeightId,
      maritalStatusIds,
      educationIds,
      occupationIds,
      minIncomeId,
      maxIncomeId,
      minWealthId,
      maxWealthId,
      countryIds,
      stateIds = [],
      cityIds = [],
    } = dto;
    // 1. Verify member exists
    const member = await this.memberRepo.findOne({
      where: { id: memberId },
      select: ['id'],
    });
    if (!member) {
      throw new NotFoundException(`Member with ID ${memberId} not found`);
    }
    // 2. Business validation (you can keep @BeforeInsert/Update too)
    if (minAge > maxAge) {
      throw new BadRequestException('min_age must be ≤ max_age');
    }
    if (minHeightId > maxHeightId) {
      throw new BadRequestException('min_height_id must be ≤ max_height_id');
    }
    if (minIncomeId > maxIncomeId) {
      throw new BadRequestException('min_income_id must be ≤ max_income_id');
    }
    // 3. Prepare entity data
    const preferenceData: Partial<MemberPartnerPreference> = {
      memberId,
      minAge,
      maxAge,
      minHeightId,
      maxHeightId,
      manglikStatusId,
      minIncomeId,
      maxIncomeId,
      minWealthId,
      maxWealthId,
      religionIds: JSON.stringify(religionIds),
      casteIds: JSON.stringify(casteIds),
      subCasteIds: JSON.stringify(subCasteIds),
      motherTongueIds: JSON.stringify(motherTongueIds),
      maritalStatusIds: JSON.stringify(maritalStatusIds),
      educationIds: JSON.stringify(educationIds),
      occupationIds: JSON.stringify(occupationIds),
      countryIds: JSON.stringify(countryIds),
      stateIds: JSON.stringify(stateIds),
      cityIds: JSON.stringify(cityIds),
    };
    // 4. Find existing record
    let preference = await this.partnerPreferenceRepo.findOne({
      where: { memberId: memberId },
    });
    if (preference) {
      // Update
      this.partnerPreferenceRepo.merge(preference, preferenceData);
      preference = await this.partnerPreferenceRepo.save(preference);
    } else {
      // Create
      preference = this.partnerPreferenceRepo.create(preferenceData);
      preference = await this.partnerPreferenceRepo.save(preference);
    }
    return preference;
  }

  async createOrUpdateProfilePhoto(dto: UploadPhotoDto, file: Express.Multer.File) {
    const { memberId, type } = dto;
    const imagePath = `uploads/member-photos/${file.filename}`;

    if (type === 1) {
      const existing = await this.memberPhotoRepository.findOne({ where: { memberId, type: 1 } });

      if (existing) {
        // Delete old physical file
        if (existing.image) {
          const oldPath = join(process.cwd(), existing.image);
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
        existing.image = imagePath;
        return this.memberPhotoRepository.save(existing);
      }

      const photo = this.memberPhotoRepository.create({ memberId, image: imagePath, type });
      return this.memberPhotoRepository.save(photo);
    }

    if (type === 2) {
      const count = await this.memberPhotoRepository.count({ where: { memberId, type: 2 } });
      if (count >= 6) throw new BadRequestException('Maximum 6 gallery photos allowed');

      const photo = this.memberPhotoRepository.create({ memberId, image: imagePath, type: 2 });
      return this.memberPhotoRepository.save(photo);
    }

    throw new BadRequestException('Invalid photo type');
  }

  async deleteGalleryPhoto(galleryId: number, memberId: number) {
    const photo = await this.memberPhotoRepository.findOne({
      where: { id: galleryId, memberId, type: 2 },
    });

    if (!photo) throw new NotFoundException('Photo not found');

    // Delete physical file
    if (photo.image) {
      const filePath = join(process.cwd(), photo.image);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await this.memberPhotoRepository.remove(photo);
    return { success: true, message: 'Gallery photo deleted' };
  }
  
  async getSelectedFields(device_type_id: number, platform_id: number): Promise<string[]> {
    const configs = await this.deviceTypeFieldConfigRepository.find({
      where: { deviceTypeId: device_type_id, platformId: platform_id, isSelected: true },
      select: ['fieldKey'],
      order: { sortOrder: 'ASC' },
    });

    return configs.map(config => config.fieldKey);
  }

  async createOrUpdateDeviceTypeFields(createDto: CreateDeviceTypeFieldDto): Promise<{ success: boolean; message: string }> {
    const { device_type_id, platform_id, selected_fields } = createDto;

    // Check if records exist for this device type
    const existingRecords = await this.deviceTypeFieldConfigRepository.find({
      where: { deviceTypeId: device_type_id, platformId: platform_id }
    });

    if (existingRecords.length > 0) {
      // Delete all existing records
      await this.deviceTypeFieldConfigRepository.delete({ deviceTypeId: device_type_id, platformId: platform_id });
      
      // Insert new records for selected fields
      if (selected_fields && selected_fields.length > 0) {
        const configsToInsert = selected_fields.map((fieldKey, index) => {
          const config = new DeviceTypeFieldConfig();
          config.deviceTypeId = device_type_id;
          config.platformId = platform_id;
          config.fieldKey = fieldKey;
          config.isSelected = true;
          config.sortOrder = index;
          return config;
        });
        await this.deviceTypeFieldConfigRepository.save(configsToInsert);
      }
      
      return { success: true, message: 'Device type fields updated successfully' };
    } else {
      // Create new records
      if (selected_fields && selected_fields.length > 0) {
        const configsToInsert = selected_fields.map((fieldKey, index) => {
          const config = new DeviceTypeFieldConfig();
          config.deviceTypeId = device_type_id;
          config.platformId = platform_id;
          config.fieldKey = fieldKey;
          config.isSelected = true;
          config.sortOrder = index;
          return config;
        });
        await this.deviceTypeFieldConfigRepository.save(configsToInsert);
      }
      
      return { success: true, message: 'Device type fields created successfully' };
    }
  }

  async updateSingleField(updateDto: UpdateDeviceTypeFieldDto): Promise<DeviceTypeFieldConfig> {
    // Destructure with correct property names from DTO
    const { device_type_id, field_key, is_selected } = updateDto;

    // Check if record exists
    const existingRecord = await this.deviceTypeFieldConfigRepository.findOne({
      where: { 
        deviceTypeId: device_type_id, 
        fieldKey: field_key 
      }
    });

    if (existingRecord) {
      // Update existing record
      existingRecord.isSelected = is_selected;
      return await this.deviceTypeFieldConfigRepository.save(existingRecord);
    } else {
      // Create new record
      const newRecord = this.deviceTypeFieldConfigRepository.create({
        deviceTypeId: device_type_id,
        fieldKey: field_key,
        isSelected: is_selected,
        sortOrder: 0,
      });
      return await this.deviceTypeFieldConfigRepository.save(newRecord);
    }
  }

  async deleteDeviceTypeFields(device_type_id: number): Promise<{ success: boolean; message: string }> {
    const result = await this.deviceTypeFieldConfigRepository.delete({ deviceTypeId: device_type_id });
    
    if (result.affected === 0) {
      return { success: false, message: `No configuration found for device type ID: ${device_type_id}` };
    }
    
    return { success: true, message: 'Device type fields deleted successfully' };
  }

  async getDeviceTypeStats(): Promise<any[]> {
    const stats = await this.deviceTypeFieldConfigRepository
      .createQueryBuilder('config')
      .select('config.deviceTypeId', 'device_type_id')
      .addSelect('COUNT(CASE WHEN config.isSelected = true THEN 1 END)', 'selected_count')
      .addSelect('COUNT(*)', 'total_count')
      .groupBy('config.deviceTypeId')
      .getRawMany();

    return stats;
  }

}

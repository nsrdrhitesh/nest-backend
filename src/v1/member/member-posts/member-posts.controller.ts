import {
  Controller, 
  Post, Get, Query,
  Put,
  Delete,
  Body,
  Param,
  UseInterceptors,
  UploadedFile,
  // FileInterceptor,
  BadRequestException,
} from '@nestjs/common';
import { diskStorage } from 'multer';
import type { Express } from 'express';
import { MemberPostsService } from './member-posts.service';
import { CreateInquiryMemberDto } from '../dto/create-inquiry-member.dto';
import { Public } from '../../auth/decorators/public.decorator';
import { CreateMemberStep2Dto } from '../dto/create-member-step2.dto';
import { CreateMemberReligionProfileDto } from '../dto/create-member-religion.dto';
import { CreateMemberPersonalBasicDto } from '../dto/create-member-personal-basic.dto';
import { MemberEducationProfession } from '../entities/member/member-education-profession.entity';
import { CreateMemberEducationProfessionDto } from '../dto/create-member-education-profession.dto';
import { CreateMemberResidenceDto } from '../dto/create-member-residence.dto';
import { PartnerPreferenceDto } from '../dto/create-member-partner-preference.dto';
import { MemberPhoto } from '../entities/member/member-photo.entity';
import { UploadPhotoDto } from '../dto/upload-photo.dto';
import { FileInterceptor } from '@nestjs/platform-express';
// import { JwtAuthGuard } from 'src/v1/auth/guards/jwt-auth.guard';
import { UpdateMemberBasicDto } from '../dto/update-member-basic.dto';
import { MemberPrivacySetting } from '../entities/member/member-privacy-setting.entity';
import { UpdatePrivacySettingsDto } from '../dto/update-privacy-settings.dto';
import { CreateMemberLifestyleDto } from '../dto/create-member-lifestyle.dto';
import { CreateMemberReligionDto } from '../dto/create-member-religion-touch.dto';
import { CreateMemberFamilyDetailDto } from '../dto/create-member-family-detail.dto';
import { DeviceTypeFieldConfig } from '../entities/member/device-type-field-config.entity';
import { CreateDeviceTypeFieldDto } from '../dto/create-device-type-field.dto';
import { UpdateDeviceTypeFieldDto } from '../dto/update-device-type-field.dto';

@Controller('v1/member')
export class MemberPostsController {
  constructor(private readonly memberPostsService: MemberPostsService) {}

  @Post('registration-1')
  @Public()
  async createInquiry(@Body() createInquiryMemberDto: CreateInquiryMemberDto) {
    return this.memberPostsService.createOrUpdate(createInquiryMemberDto);
  }

  @Post('registration-2')
  @Public()
  async createMemberStep2(
    @Body() createMemberDto: CreateMemberStep2Dto
  ) {
    return this.memberPostsService.createMemberStep2(createMemberDto);
  }

  @Put('update-registration-basic')
  @Public()
  async updateMemberBasic(@Body() updateDto: UpdateMemberBasicDto) {
    return this.memberPostsService.updateMemberBasic(updateDto);
  }

  // @Post('registrationInfo')
  // @Public()
  // async updateRegistrationInfo(
  //   @Body() createMemberDto: CreateMemberStep2Dto
  // ) {
  //   return this.memberPostsService.createMemberStep2(createMemberDto);
  // }

  @Post('member-religion')
  @Public()
  async createOrUpdateReligion(
    @Body() createReligionDto: CreateMemberReligionProfileDto
  ) {
    return this.memberPostsService.createOrUpdateReligion(createReligionDto);
  }

  @Post('member-personal-basic')
  @Public()
  async createOrUpdatePersonalBasic(
    @Body() createPersonalBasicDto: CreateMemberPersonalBasicDto,
  ) {
    return this.memberPostsService.createOrUpdatePersonalBasic(createPersonalBasicDto);
  }

  @Post('member-education-profession')
  @Public()
  async createOrUpdateEducationProfession(
    @Body() createEducationProfession: CreateMemberEducationProfessionDto,
  ) {
    return this.memberPostsService.createOrUpdateEducationProfession(createEducationProfession);
  }

  @Post('member-residence')
  @Public()
  async createOrUpdateResidence(
    @Body() createMemberResidence: CreateMemberResidenceDto,
  ) {
    return this.memberPostsService.createOrUpdateResidence(createMemberResidence);
  }

  @Post('partner-preference')
  @Public()
  async createOrUpdatePartnerPreference(
    @Body() memberPartnerPreference: PartnerPreferenceDto,
  ) {
    return this.memberPostsService.createOrUpdatePartnerPreference(memberPartnerPreference);
  }

  @Post('update-privacy-settings')
  @Public()
  async updatePrivacySettings(
    @Body() updateDto: UpdatePrivacySettingsDto,
  ) {
    return this.memberPostsService.createOrUpdatePrivacySettings(updateDto);
  }

  @Post('member-religion-touch')
  @Public()
  async createOrUpdateReligionTouch(
    @Body() createReligionTouchDto: CreateMemberReligionDto,
  ) {
    return this.memberPostsService.createOrUpdateReligionTouch(createReligionTouchDto);
  }

  @Post('member-family-detail')
  @Public()
  async createOrUpdateFamilyDetail(@Body() dto: CreateMemberFamilyDetailDto) {
    return this.memberPostsService.createOrUpdateFamilyDetail(dto);
  }

  @Post('member-lifestyle')
  @Public()
  async createOrUpdateLifestyle(
    @Body() dto: CreateMemberLifestyleDto,
  ) {
    return this.memberPostsService.createOrUpdateLifestyle(dto);
  }

  @Post('profile-photo')
  @Public()
  @UseInterceptors(
    FileInterceptor('profilePhoto', {
      storage: diskStorage({
        destination: './uploads/member-photos',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = file.originalname.split('.').pop()?.toLowerCase() || 'jpg';
          cb(null, `${uniqueSuffix}.${ext}`);
        },
      }),
      fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
          return cb(new Error('Only images allowed'), false);
        }
        cb(null, true);
      },
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  async createOrUpdateProfilePhoto(
    @Body() uploadPhoto: UploadPhotoDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) throw new BadRequestException('Photo file is required');
    return this.memberPostsService.createOrUpdateProfilePhoto(uploadPhoto, file);
  }

  // DELETE /member/profile-photo/:galleryId
  @Delete('photo/:id/:mId')
  @Public()
  async deleteGalleryPhoto(
    @Param('id') id: number,
    @Param('mId') memberId: number,
  ) {
    return this.memberPostsService.deleteGalleryPhoto(id, memberId);
  }

  // @Get('device-type-fields')
  // @Public()
  // async getSelectedFields(@Query('device_type_id') device_type_id: string) {
  //   const deviceTypeIdNum = parseInt(device_type_id, 10);
    
  //   if (isNaN(deviceTypeIdNum)) {
  //     return {
  //       success: false,
  //       message: 'Invalid device_type_id parameter',
  //     };
  //   }

  //   const selectedFields = await this.memberPostsService.getSelectedFields(deviceTypeIdNum);
    
  //   return {
  //     success: true,
  //     data: { selected_fields: selectedFields },
  //   };
  // }

  @Get('device-type-fields')
  @Public()
  async getSelectedFields(@Query() query: any) {
    // Support both snake_case and camelCase
    const deviceTypeId = query.device_type_id || query.deviceTypeId;
    const deviceTypeIdNum = parseInt(deviceTypeId, 10);
    // Validate input
    if (!deviceTypeId || isNaN(deviceTypeIdNum)) {
      throw new BadRequestException('Invalid device_type_id parameter');
    }

    const platformId = query.platform_id || query.platformId;
    console.log("Okay test Hitrest:- ",platformId);
    const platformIdNum = parseInt(platformId, 10);
    // Validate input
    if (!platformId || isNaN(platformIdNum)) {
      throw new BadRequestException('Invalid platform_id 001  parameter');
    }

    // Service call
    const selectedFields = await this.memberPostsService.getSelectedFields(deviceTypeIdNum, platformIdNum);

    return {
      success: true,
      data: {
        selected_fields: selectedFields,
      },
    };
  }

  @Post('device-type-fields')
  @Public()
  async createOrUpdateDeviceTypeFields(@Body() createDto: CreateDeviceTypeFieldDto) {
    return this.memberPostsService.createOrUpdateDeviceTypeFields(createDto);
  }

  @Post('device-type-fields/single-field')
  @Public()
  async updateSingleField(@Body() updateDto: UpdateDeviceTypeFieldDto) {
    return this.memberPostsService.updateSingleField(updateDto);
  }

  @Delete('device-type-fields/:device_type_id')
  @Public()
  async deleteDeviceTypeFields(@Param('device_type_id') device_type_id: string) {
    const deviceTypeIdNum = parseInt(device_type_id, 10);
    
    if (isNaN(deviceTypeIdNum)) {
      return {
        success: false,
        message: 'Invalid device_type_id parameter',
      };
    }

    return this.memberPostsService.deleteDeviceTypeFields(deviceTypeIdNum);
  }

  @Get('device-type-fields/stats')
  @Public()
  async getDeviceTypeStats() {
    const stats = await this.memberPostsService.getDeviceTypeStats();
    return {
      success: true,
      data: stats,
    };
  }

}


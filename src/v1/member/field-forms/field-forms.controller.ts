// src/modules/member-admin/member-admin.controller.ts
import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  Query, 
  ParseIntPipe, 
  Req,
  UseInterceptors,
  UploadedFile,
  BadRequestException
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MemberAdminService } from './field-forms.service';
import { Public } from '../../auth/decorators/public.decorator';
import { MemberActionDto, MemberAdminQueryDto, UploadDocumentDto } from './dto/member-action.dto';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('v1/member-admin')
export class MemberAdminController {
  constructor(private readonly memberAdminService: MemberAdminService) {}

  @Get('actions/:memberId')
  @Public()
  async getMemberActions(@Param('memberId', ParseIntPipe) memberId: number) {
    const data = await this.memberAdminService.getMemberActions(memberId);
    return {
      success: true,
      data,
      message: 'Member actions retrieved successfully'
    };
  }

  @Get('actions')
  @Public()
  async getAllMemberActions(@Query() query: MemberAdminQueryDto) {
    const data = await this.memberAdminService.getAllMemberActions(query);
    return {
      success: true,
      data,
      message: 'Member actions retrieved successfully'
    };
  }

  @Post('action')
  @Public()
  async performAction(@Body() actionDto: MemberActionDto, @Req() req: any) {
    const adminId = req.user?.id || 1;
    const result = await this.memberAdminService.performAction(actionDto, adminId);
    return result;
  }

  @Post('upload-caste-document')
  @Public()
  @UseInterceptors(FileInterceptor('document', {
    storage: diskStorage({
      destination: './uploads/caste-documents',
      filename: (req, file, callback) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const fileExt = extname(file.originalname);
        callback(null, `caste-${uniqueSuffix}${fileExt}`);
      }
    }),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, callback) => {
      const allowedTypes = /jpeg|jpg|png|pdf/;
      const fileExt = extname(file.originalname).toLowerCase();
      const isExtAllowed = allowedTypes.test(fileExt);
      const isMimeAllowed = allowedTypes.test(file.mimetype);

      if (isMimeAllowed && isExtAllowed) {
        return callback(null, true);
      } else {
        callback(new BadRequestException('Only image and PDF files are allowed!'), false);
      }
    }
  }))
  async uploadCasteDocument(
    @UploadedFile() file: Express.Multer.File,
    @Body('member_id') memberId: string,
    @Body('document_type') documentType: string,
    @Req() req: any
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const adminId = req.user?.id || 1;
    const documentPath = `/uploads/caste-documents/${file.filename}`;

    await this.memberAdminService.updateCasteDocument(
      parseInt(memberId), 
      documentPath, 
      file.originalname,
      adminId
    );

    return {
      success: true,
      message: 'Caste document uploaded successfully',
      data: { path: documentPath, name: file.originalname }
    };
  }

  @Post('upload-document')
  @Public()
  @UseInterceptors(FileInterceptor('document', {
    storage: diskStorage({
      destination: './uploads/verification-documents',
      filename: (req, file, callback) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const fileExt = extname(file.originalname);
        callback(null, `doc-${uniqueSuffix}${fileExt}`);
      }
    }),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, callback) => {
      const allowedTypes = /jpeg|jpg|png|pdf/;
      const fileExt = extname(file.originalname).toLowerCase();
      const isExtAllowed = allowedTypes.test(fileExt);
      const isMimeAllowed = allowedTypes.test(file.mimetype);

      if (isMimeAllowed && isExtAllowed) {
        return callback(null, true);
      } else {
        callback(new BadRequestException('Only image and PDF files are allowed!'), false);
      }
    }
  }))
  async uploadDocument(
    @UploadedFile() file: Express.Multer.File,
    @Body('member_id') memberId: string,
    @Req() req: any
  ) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const adminId = req.user?.id || 1;
    const documentPath = `/uploads/verification-documents/${file.filename}`;

    await this.memberAdminService.updateDocumentVerification(
      parseInt(memberId), 
      documentPath, 
      file.originalname,
      adminId
    );

    return {
      success: true,
      message: 'Document uploaded successfully',
      data: { path: documentPath, name: file.originalname }
    };
  }
}
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlatformMemberFieldsController } from './platform-member-fields.controller';
import { PlatformMemberFieldsService } from './platform-member-fields.service';
import { PlatformMemberField } from '../entities/platform-member-field.entity';
import { MemberFieldsModule } from '../member-fields/member-fields.module';

@Module({
  imports: [TypeOrmModule.forFeature([PlatformMemberField]), MemberFieldsModule],
  controllers: [PlatformMemberFieldsController],
  providers: [PlatformMemberFieldsService],
})
export class PlatformMemberFieldsModule {}
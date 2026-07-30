import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemberFieldsController } from './member-fields.controller';
import { MemberFieldsService } from './member-fields.service';
import { MemberField } from '../entities/member-field.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MemberField])],
  controllers: [MemberFieldsController],
  providers: [MemberFieldsService],
  exports: [MemberFieldsService],
})
export class MemberFieldsModule {}
// D:\Next-Nest\Matrimony\backedn-repo\src\v1\platforms\member-conditions\member-conditions.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemberConditionsService } from './member-condition.service';
import { MemberConditionsController } from './member-condition.controller';
import { MemberCondition } from '../entities/member-condition.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MemberCondition])],
  controllers: [MemberConditionsController],
  providers: [MemberConditionsService],
  exports: [MemberConditionsService],
})
export class MemberConditionsModule {}
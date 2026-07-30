// D:\Next-Nest\Matrimony\backedn-repo\src\v1\platforms\member-conditions\dto\update-member-condition.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateMemberConditionDto } from './create-member-condition.dto';

export class UpdateMemberConditionDto extends PartialType(CreateMemberConditionDto) {}
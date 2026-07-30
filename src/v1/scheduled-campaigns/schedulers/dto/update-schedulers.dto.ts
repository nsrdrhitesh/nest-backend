import { PartialType } from '@nestjs/mapped-types';
import { CreateSchedulerDto } from './create-schedulers.dto';

export class UpdateSchedulerDto extends PartialType(CreateSchedulerDto) {}
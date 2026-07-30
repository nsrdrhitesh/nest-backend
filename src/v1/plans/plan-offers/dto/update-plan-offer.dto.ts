import { PartialType } from '@nestjs/mapped-types';
import { CreatePlanOfferDto } from './create-plan-offer.dto';

export class UpdatePlanOfferDto extends PartialType(CreatePlanOfferDto) {}
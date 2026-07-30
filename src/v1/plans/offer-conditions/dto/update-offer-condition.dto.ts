import { PartialType } from '@nestjs/mapped-types';
import { CreateOfferConditionDto } from './create-offer-condition.dto';

export class UpdateOfferConditionDto extends PartialType(CreateOfferConditionDto) {}
import { PartialType } from '@nestjs/mapped-types';
import { CreateGstSettingDto } from './create-gst-setting.dto';

export class UpdateGstSettingDto extends PartialType(CreateGstSettingDto) {}
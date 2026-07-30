// src/modules/device-type-field/dto/update-device-type-field.dto.ts

import { IsInt, IsNotEmpty, IsBoolean, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateDeviceTypeFieldDto {
  @ApiProperty({ description: 'Device type ID', example: 1 })
  @IsInt()
  @IsNotEmpty()
  device_type_id!: number;

  @ApiProperty({ description: 'Field key', example: 'first_name' })
  @IsString()
  @IsNotEmpty()
  field_key!: string;

  @IsInt()
  @IsNotEmpty()
  platform_id!: number;

  @ApiProperty({ description: 'Selection status', example: true })
  @IsBoolean()
  @IsNotEmpty()
  is_selected!: boolean;
}
// src/modules/device-type-field/dto/create-device-type-field.dto.ts

import { IsInt, IsArray, IsNotEmpty, ArrayNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDeviceTypeFieldDto {
  @ApiProperty({ description: 'Device type ID', example: 1 })
  @IsInt()
  @IsNotEmpty()
  device_type_id!: number;

  @IsInt()
  @IsNotEmpty()
  platform_id!: number;

  @ApiProperty({ description: 'Array of selected field keys', example: ['first_name', 'email', 'religion'] })
  @IsArray()
  @ArrayNotEmpty()
  selected_fields!: string[];
}
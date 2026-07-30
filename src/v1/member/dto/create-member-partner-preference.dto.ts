import { 
    IsArray, 
    IsNumber, 
    IsNotEmpty, 
    Min, 
    Max, 
    ArrayNotEmpty,
    ValidateIf,
    IsInt,
    IsPositive,
    IsOptional
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class PartnerPreferenceDto {
    @ApiProperty({ description: 'Member ID (from params or auth)' })
    @IsInt()
    @IsPositive()
    @IsNotEmpty()
    @Type(() => Number)
    memberId!: number;

    @ApiProperty({ 
        example: [1, 2, 3], 
        description: 'Array of religion IDs',
        type: [Number]
    })
    @IsArray()
    @IsNumber({}, { each: true })
    @ArrayNotEmpty({ message: 'At least one religion must be selected' })
    @Type(() => Number)
    religionIds!: number[];

    @ApiProperty({ 
        example: [12, 15], 
        description: 'Array of caste IDs',
        type: [Number],
        required: false
    })
    @IsArray()
    @IsNumber({}, { each: true })
    @IsOptional()
    @Type(() => Number)
    casteIds?: number[];

    @ApiProperty({ 
        example: [12, 15], 
        description: 'Array of sub caste IDs',
        type: [Number],
        required: false
    })
    @IsArray()
    @IsNumber({}, { each: true })
    @IsOptional()
    @Type(() => Number)
    subCasteIds?: number[];
    // subCasteIds

    @ApiProperty({ 
        example: [1, 3], 
        description: 'Array of mother tongue IDs',
        type: [Number]
    })
    @IsArray()
    @IsNumber({}, { each: true })
    @ArrayNotEmpty({ message: 'At least one mother tongue must be selected' })
    @Type(() => Number)
    motherTongueIds!: number[];

    @ApiProperty({ 
        example: 20, 
        description: 'Minimum age preference',
        minimum: 18,
        maximum: 70
    })
    @IsNumber()
    @IsNotEmpty()
    @Min(18, { message: 'Minimum age must be at least 18' })
    @Max(70, { message: 'Minimum age cannot exceed 70' })
    @Type(() => Number)
    minAge!: number;

    @ApiProperty({ 
        example: 27, 
        description: 'Maximum age preference',
        minimum: 18,
        maximum: 70
    })
    @IsNumber()
    @IsNotEmpty()
    @Min(18, { message: 'Maximum age must be at least 18' })
    @Max(70, { message: 'Maximum age cannot exceed 70' })
    @Type(() => Number)
    maxAge!: number;

    @ApiProperty({ 
        example: 2, 
        description: 'Minimum height ID',
        minimum: 1
    })
    @IsNumber()
    @IsNotEmpty()
    @Min(1, { message: 'Minimum height ID must be a positive number' })
    @Type(() => Number)
    minHeightId!: number;

    @ApiProperty({ 
        example: 10, 
        description: 'Manglik Status ID',
        minimum: 1
    })
    @IsNumber()
    @IsOptional()
    @Min(1, { message: 'Manglik Status ID must be a positive number' })
    @Type(() => Number)
    manglikStatusId!: number;

    @ApiProperty({ 
        example: 10, 
        description: 'Maximum height ID',
        minimum: 1
    })
    @IsNumber()
    @IsNotEmpty()
    @Min(1, { message: 'Maximum height ID must be a positive number' })
    @Type(() => Number)
    maxHeightId!: number;

    @ApiProperty({ 
        example: [1], 
        description: 'Array of marital status IDs',
        type: [Number]
    })
    @IsArray()
    @IsNumber({}, { each: true })
    @ArrayNotEmpty({ message: 'At least one marital status must be selected' })
    @Type(() => Number)
    maritalStatusIds!: number[];

    @ApiProperty({ 
        example: [133, 97], 
        description: 'Array of education IDs',
        type: [Number]
    })
    @IsArray()
    @IsNumber({}, { each: true })
    @ArrayNotEmpty({ message: 'At least one education level must be selected' })
    @Type(() => Number)
    educationIds!: number[];

    @ApiProperty({ 
        example: [1, 2, 3, 4, 5, 6], 
        description: 'Array of occupation IDs',
        type: [Number]
    })
    @IsArray()
    @IsNumber({}, { each: true })
    @ArrayNotEmpty({ message: 'At least one occupation must be selected' })
    @Type(() => Number)
    occupationIds!: number[];

    @ApiProperty({ 
        example: 3, 
        description: 'Minimum income ID',
        minimum: 1
    })
    @IsNumber()
    @IsNotEmpty()
    @Min(1, { message: 'Minimum income ID must be a positive number' })
    @Type(() => Number)
    minIncomeId!: number;

    @ApiProperty({ 
        example: 15, 
        description: 'Maximum income ID',
        minimum: 1
    })
    @IsNumber()
    @IsNotEmpty()
    @Min(1, { message: 'Maximum income ID must be a positive number' })
    @Type(() => Number)
    maxIncomeId!: number;

    @ApiProperty({ 
        example: 3, 
        description: 'Minimum wealth ID',
        minimum: 1
    })
    @IsNumber()
    // @IsNotEmpty()
    @Min(0, { message: 'Minimum wealth ID must be a positive number' })
    @Type(() => Number)
    minWealthId!: number;

    @ApiProperty({ 
        example: 15, 
        description: 'Maximum wealth ID',
        minimum: 1
    })
    @IsNumber()
    // @IsNotEmpty()
    @Min(0, { message: 'Maximum wealth ID must be a positive number' })
    @Type(() => Number)
    maxWealthId!: number;

    @ApiProperty({ 
        example: [101, 31], 
        description: 'Array of country IDs',
        type: [Number]
    })
    @IsArray()
    @IsNumber({}, { each: true })
    @ArrayNotEmpty({ message: 'At least one country must be selected' })
    @Type(() => Number)
    countryIds!: number[];

    @ApiProperty({ 
        example: [22, 12, 17], 
        description: 'Array of state IDs',
        type: [Number],
        required: false
    })
    @IsArray()
    @IsNumber({}, { each: true })
    @IsOptional()
    @Type(() => Number)
    stateIds?: number[];

    @ApiProperty({ 
        example: [412, 416, 407, 408, 399], 
        description: 'Array of city IDs',
        type: [Number],
        required: false
    })
    @IsArray()
    @IsNumber({}, { each: true })
    @IsOptional()
    @Type(() => Number)
    cityIds?: number[];
}

// Custom validator for age range
export class ValidateAgeRange {
    validate(value: any, args: any) {
        const { minAge, maxAge } = args.object;
        return minAge <= maxAge;
    }

    defaultMessage(args: any) {
        return 'Maximum age must be greater than or equal to minimum age';
    }
}

// Custom validator for height range
export class ValidateHeightRange {
    validate(value: any, args: any) {
        const { minHeightId, maxHeightId } = args.object;
        return minHeightId <= maxHeightId;
    }

    defaultMessage(args: any) {
        return 'Maximum height must be greater than or equal to minimum height';
    }
}

// Custom validator for income range
export class ValidateIncomeRange {
    validate(value: any, args: any) {
        const { minIncomeId, maxIncomeId } = args.object;
        return minIncomeId <= maxIncomeId;
    }

    defaultMessage(args: any) {
        return 'Maximum income must be greater than or equal to minimum income';
    }
}
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsObject,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { Amenity, HousingType } from '../../../types/index.js';
import { CityDto } from './city.dto.js';
import { LocationDto } from './location.dto.js';
import { UpdateOfferValidationMessage } from './update-offer.messages.js';

export class UpdateOfferDto {
  @IsOptional()
  @IsString({ message: UpdateOfferValidationMessage.title.invalidFormat })
  @MinLength(10, { message: UpdateOfferValidationMessage.title.minLength })
  @MaxLength(100, { message: UpdateOfferValidationMessage.title.maxLength })
  public title?: string;

  @IsOptional()
  @IsString({ message: UpdateOfferValidationMessage.description.invalidFormat })
  @MinLength(20, { message: UpdateOfferValidationMessage.description.minLength })
  @MaxLength(1024, { message: UpdateOfferValidationMessage.description.maxLength })
  public description?: string;

  @IsOptional()
  @IsDateString({}, { message: UpdateOfferValidationMessage.postDate.invalidFormat })
  public postDate?: Date;

  @IsOptional()
  @IsObject({ message: UpdateOfferValidationMessage.city.invalidFormat })
  @ValidateNested({ message: UpdateOfferValidationMessage.city.invalidFormat })
  @Type(() => CityDto)
  public city?: CityDto;

  @IsOptional()
  @IsUrl({}, { message: UpdateOfferValidationMessage.previewImage.invalidFormat })
  public previewImage?: string;

  @IsOptional()
  @IsArray({ message: UpdateOfferValidationMessage.images.invalidFormat })
  @ArrayMinSize(6, { message: UpdateOfferValidationMessage.images.invalidCount })
  @ArrayMaxSize(6, { message: UpdateOfferValidationMessage.images.invalidCount })
  @IsUrl({}, { each: true, message: UpdateOfferValidationMessage.images.invalidItem })
  public images?: string[];

  @IsOptional()
  @IsBoolean({ message: UpdateOfferValidationMessage.isPremium.invalidFormat })
  public isPremium?: boolean;

  @IsOptional()
  @IsEnum(HousingType, { message: UpdateOfferValidationMessage.housingType.invalid })
  public housingType?: HousingType;

  @IsOptional()
  @IsInt({ message: UpdateOfferValidationMessage.roomsCount.invalidFormat })
  @Min(1, { message: UpdateOfferValidationMessage.roomsCount.minValue })
  @Max(8, { message: UpdateOfferValidationMessage.roomsCount.maxValue })
  public roomsCount?: number;

  @IsOptional()
  @IsInt({ message: UpdateOfferValidationMessage.guestsCount.invalidFormat })
  @Min(1, { message: UpdateOfferValidationMessage.guestsCount.minValue })
  @Max(10, { message: UpdateOfferValidationMessage.guestsCount.maxValue })
  public guestsCount?: number;

  @IsOptional()
  @IsInt({ message: UpdateOfferValidationMessage.price.invalidFormat })
  @Min(100, { message: UpdateOfferValidationMessage.price.minValue })
  @Max(100000, { message: UpdateOfferValidationMessage.price.maxValue })
  public price?: number;

  @IsOptional()
  @IsArray({ message: UpdateOfferValidationMessage.amenities.invalidFormat })
  @ArrayMinSize(1, { message: UpdateOfferValidationMessage.amenities.empty })
  @ArrayUnique({ message: UpdateOfferValidationMessage.amenities.notUnique })
  @IsEnum(Amenity, { each: true, message: UpdateOfferValidationMessage.amenities.invalid })
  public amenities?: Amenity[];

  @IsOptional()
  @IsObject({ message: UpdateOfferValidationMessage.location.invalidFormat })
  @ValidateNested({ message: UpdateOfferValidationMessage.location.invalidFormat })
  @Type(() => LocationDto)
  public location?: LocationDto;
}

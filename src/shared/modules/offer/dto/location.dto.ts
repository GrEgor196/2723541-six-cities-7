import { IsNumber, Max, Min } from 'class-validator';
import { CreateOfferValidationMessage } from './create-offer.messages.js';

export class LocationDto {
  @IsNumber({}, { message: CreateOfferValidationMessage.location.invalidLatitude })
  @Min(-90, { message: CreateOfferValidationMessage.location.invalidLatitude })
  @Max(90, { message: CreateOfferValidationMessage.location.invalidLatitude })
  public latitude: number;

  @IsNumber({}, { message: CreateOfferValidationMessage.location.invalidLongitude })
  @Min(-180, { message: CreateOfferValidationMessage.location.invalidLongitude })
  @Max(180, { message: CreateOfferValidationMessage.location.invalidLongitude })
  public longitude: number;
}

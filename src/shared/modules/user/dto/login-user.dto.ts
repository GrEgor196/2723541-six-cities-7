import {
  IsEmail,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { LoginUserValidationMessage } from './login-user.messages.js';

export class LoginUserDto {
  @IsEmail({}, { message: LoginUserValidationMessage.email.invalidFormat })
  public email: string;

  @IsString({ message: LoginUserValidationMessage.password.invalidFormat })
  @MinLength(6, { message: LoginUserValidationMessage.password.minLength })
  @MaxLength(12, { message: LoginUserValidationMessage.password.maxLength })
  public password: string;
}

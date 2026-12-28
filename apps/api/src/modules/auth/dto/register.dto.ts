import { IsEmail, IsOptional, IsString, Length, Matches } from 'class-validator';
import { IsDominicanTaxId } from '../../../common/validation/is-dominican-tax-id.decorator';

export class RegisterDto {
  @IsString()
  @Length(2, 120)
  companyName!: string;

  @IsOptional()
  @IsString()
  @IsDominicanTaxId()
  taxId?: string;

  @IsString()
  @Length(2, 60)
  firstName!: string;

  @IsString()
  @Length(2, 60)
  lastName!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @Length(10, 72)
  @Matches(/[a-z]/, { message: 'La contraseña debe incluir una letra minúscula.' })
  @Matches(/[A-Z]/, { message: 'La contraseña debe incluir una letra mayúscula.' })
  @Matches(/[0-9]/, { message: 'La contraseña debe incluir un número.' })
  password!: string;
}

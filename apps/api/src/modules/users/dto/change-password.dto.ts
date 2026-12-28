import { IsString, Length, Matches } from 'class-validator';

export class ChangePasswordDto {
  @IsString()
  currentPassword!: string;

  @IsString()
  @Length(10, 72)
  @Matches(/[a-z]/, { message: 'La contraseña debe incluir una letra minúscula.' })
  @Matches(/[A-Z]/, { message: 'La contraseña debe incluir una letra mayúscula.' })
  @Matches(/[0-9]/, { message: 'La contraseña debe incluir un número.' })
  newPassword!: string;
}

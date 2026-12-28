import { validateSync } from 'class-validator';
import { RegisterDto } from './register.dto';
import { ChangePasswordDto } from '../../users/dto/change-password.dto';

describe('New password validation', () => {
  const registration = (password: string) =>
    Object.assign(new RegisterDto(), {
      companyName: 'Empresa de prueba',
      firstName: 'Ana',
      lastName: 'Torres',
      email: 'ana@example.test',
      password,
    });

  it('requires the same complexity policy for signup as password recovery', () => {
    expect(
      validateSync(registration('weakpassword123')).some((issue) => issue.property === 'password'),
    ).toBe(true);
    expect(
      validateSync(registration('Segura-2026!')).some((issue) => issue.property === 'password'),
    ).toBe(false);
  });

  it('validates password changes with the same requirements', () => {
    const change = (newPassword: string) =>
      Object.assign(new ChangePasswordDto(), { currentPassword: 'Old-Secure-2026!', newPassword });

    expect(
      validateSync(change('onlylowercase12')).some((issue) => issue.property === 'newPassword'),
    ).toBe(true);
    expect(
      validateSync(change('Nueva-Segura-2026!')).some((issue) => issue.property === 'newPassword'),
    ).toBe(false);
  });
});

export const PASSWORD_POLICY_MESSAGE =
  'La contraseña debe tener entre 10 y 72 caracteres e incluir mayúscula, minúscula y un número.';

export function isStrongPassword(password: string): boolean {
  return (
    password.length >= 10 &&
    password.length <= 72 &&
    /[a-z]/.test(password) &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password)
  );
}

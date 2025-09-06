export const validateEmail = (v: string) => {
  const value = v.trim();
  if (!value) return 'Email is required';

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email format';
  return null;
};

export const validateName = (v: string) => {
  const value = v.trim();
  if (!value) return 'Name is required';
  if (value.length < 2) return 'Name must be at least 2 characters';
  if (value.length > 40) return 'Name is too long';
  return null;
};

export const validateCity = (v: string) => {
  const value = v.trim();
  if (!value) return null;
  if (value.length < 2) return 'City must be at least 2 characters';
  if (value.length > 50) return 'City is too long';
  return null;
};

export type PasswordChecks = {
  length: boolean;
  upper: boolean;
  digit: boolean;
  special: boolean;
};

export const checkPassword = (v: string): PasswordChecks => ({
  length: v.length >= 8,
  upper: /[A-Z]/.test(v),
  digit: /\d/.test(v),
  special: /[^A-Za-z0-9]/.test(v),
});

export const validatePassword = (v: string) => {
  const c = checkPassword(v);
  if (!c.length) return 'At least 8 characters';
  if (!c.upper) return 'At least 1 uppercase letter';
  if (!c.digit) return 'At least 1 digit';
  if (!c.special) return 'At least 1 special character';
  return null;
};

export const passwordStrength = (v: string) => {
  const c = checkPassword(v);
  return [c.length, c.upper, c.digit, c.special].filter(Boolean).length;
};

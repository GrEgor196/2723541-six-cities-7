export const LoginUserValidationMessage = {
  email: {
    invalidFormat: 'Email must be a valid email address',
  },
  password: {
    invalidFormat: 'Password must be a string',
    minLength: 'Minimum password length must be 6',
    maxLength: 'Maximum password length must be 12',
  },
} as const;

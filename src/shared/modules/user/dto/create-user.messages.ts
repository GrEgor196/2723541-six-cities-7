export const CreateUserValidationMessage = {
  name: {
    invalidFormat: 'Name must be a string',
    minLength: 'Minimum name length must be 1',
    maxLength: 'Maximum name length must be 15',
  },
  email: {
    invalidFormat: 'Email must be a valid email address',
  },
  avatar: {
    invalidFormat: 'Avatar must be a valid URL',
    invalidExtension: 'Avatar must be a JPG, JPEG or PNG image',
  },
  password: {
    invalidFormat: 'Password must be a string',
    minLength: 'Minimum password length must be 6',
    maxLength: 'Maximum password length must be 12',
  },
  type: {
    invalid: 'User type must be обычный or pro',
  },
} as const;

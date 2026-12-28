import { string } from 'yup';

export const emailValidationSchema = string()
  .email('Enter a valid email address')
  .test('no-alias-except-p1k', "Use a primary email without the '+' symbol", (value) => {
    if (!value) return true;

    const [localPart, domain] = value.split('@');

    if (domain === 'p1k.org') {
      return true;
    }

    return !localPart.includes('+');
  });

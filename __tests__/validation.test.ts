/**
 * @format
 */

import {
  isValidEmail,
  isValidFullName,
  isValidIdentifier,
  isValidPassword,
  isValidPhone,
} from '../src/utils/validation';

describe('validation', () => {
  it('accepts a valid email and rejects malformed ones', () => {
    expect(isValidEmail('abc@xyz.com')).toBe(true);
    expect(isValidEmail('abc@xyz')).toBe(false);
    expect(isValidEmail('abc xyz.com')).toBe(false);
  });

  it('accepts 10-15 digit phone numbers only', () => {
    expect(isValidPhone('+92 123 456789')).toBe(true);
    expect(isValidPhone('123')).toBe(false);
  });

  it('sign-in identifier accepts email or phone', () => {
    expect(isValidIdentifier('abc@xyz.com')).toBe(true);
    expect(isValidIdentifier('+92 123 456789')).toBe(true);
    expect(isValidIdentifier('not-an-id')).toBe(false);
  });

  it('full name must be letters, at least 3 characters', () => {
    expect(isValidFullName('Muhammad Zain')).toBe(true);
    expect(isValidFullName('Zain123')).toBe(false);
    expect(isValidFullName('Al')).toBe(false);
  });

  it('password must be 6 to 64 characters', () => {
    expect(isValidPassword('12345')).toBe(false);
    expect(isValidPassword('123456')).toBe(true);
    expect(isValidPassword('x'.repeat(65))).toBe(false);
  });
});

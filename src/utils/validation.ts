/**
 * Shared form validation for Sign In / Sign Up.
 *
 * @format
 */

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  const digits = value.replace(/[\s()-]/g, '');
  return /^\+?\d{10,15}$/.test(digits);
}

/** Sign In accepts an email address OR a phone number. */
export function isValidIdentifier(value: string): boolean {
  return isValidEmail(value) || isValidPhone(value);
}

/** Letters (any language), spaces, hyphens and apostrophes; at least 3 chars. */
export function isValidFullName(value: string): boolean {
  const name = value.trim();
  return name.length >= 3 && /^[\p{L}][\p{L}\s'-]*$/u.test(name);
}

export function isValidPassword(value: string): boolean {
  return value.length >= 6 && value.length <= 64;
}

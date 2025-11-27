// utils/validators.js

export function isEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

export function isRequired(value) {
  return value !== null && value !== undefined && value.toString().trim() !== "";
}

export function minLength(value, length) {
  return value && value.length >= length;
}

export function maxLength(value, length) {
  return value && value.length <= length;
}

export function isNumber(value) {
  return !isNaN(value);
}

export function isStrongPassword(password) {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return regex.test(password);
}

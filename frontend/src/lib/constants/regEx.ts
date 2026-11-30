export const NAME_REGEX = /^(?=[^\s].*[^\s]$)[A-Za-z0-9 .,'-\/]{5,100}$/;
export const NAME_MESSAGE =
  "must be 5-100 characters length, can contain characters of Latin origin, numerical characterts [0-9] and special characterts (.), (,), ('), (-), (/)";
export const EMAIL_REGEX =
  /^(?=.{1,320}$)(?=.{1,64}@)(?!\s)([A-Za-z0-9._%+-]+)@([A-Za-z0-9.-]+\.[A-Za-z]{2,})$/;
export const EMAIL_MESSAGE =
  "Email must be a valid format and cannot contain spaces";
export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,25}$/;
export const PASSWORD_MESSAGE =
  "Password must be between 8-25 characters length. Password must contain at least one uppercase, one lowercase, one digit, and one special character";
export const NAME_ALLOWED_CHARS_REGEX = /[^A-Za-z0-9 .,'\/-]/g;
export const PASSWORD_ALLOWED_CHARS_REGEX = /[^A-Za-z0-9@$!%*?&]/g;

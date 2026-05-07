const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;
const MAX_NAME_LENGTH = 60;

const normalizeName = (name = "") => name.trim().replace(/\s+/g, " ");
const normalizeEmail = (email = "") => email.trim().toLowerCase();

const createValidationError = (message, statusCode = 400) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export const validateSignupInput = ({ name, email, password, confirmPassword }) => {
  const normalizedName = normalizeName(name);
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedName) {
    throw createValidationError("Name is required.");
  }

  if (normalizedName.length > MAX_NAME_LENGTH) {
    throw createValidationError(`Name must be ${MAX_NAME_LENGTH} characters or fewer.`);
  }

  if (!normalizedEmail) {
    throw createValidationError("Email is required.");
  }

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    throw createValidationError("Please enter a valid email address.");
  }

  if (!password) {
    throw createValidationError("Password is required.");
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    throw createValidationError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`);
  }

  if (password !== confirmPassword) {
    throw createValidationError("Passwords do not match.");
  }

  return {
    name: normalizedName,
    email: normalizedEmail,
    password,
  };
};

export const validateLoginInput = ({ email, password }) => {
  const normalizedEmail = normalizeEmail(email);

  if (!normalizedEmail) {
    throw createValidationError("Email is required.");
  }

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    throw createValidationError("Please enter a valid email address.");
  }

  if (!password) {
    throw createValidationError("Password is required.");
  }

  return {
    email: normalizedEmail,
    password,
  };
};

export const authValidationConfig = {
  minPasswordLength: MIN_PASSWORD_LENGTH,
  maxNameLength: MAX_NAME_LENGTH,
};

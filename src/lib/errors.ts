export type FieldErrors = Record<string, string[]>;

export class AppError extends Error {
  readonly statusCode: number;
  readonly fields?: FieldErrors;

  constructor(message: string, statusCode: number, fields?: FieldErrors) {
    super(message);
    this.name = new.target.name;
    this.statusCode = statusCode;
    this.fields = fields;
  }
}

/** 400: the input itself is wrong (empty field, negative number...). */
export class ValidationError extends AppError {
  constructor(fields: FieldErrors, message = "Some fields are invalid") {
    super(message, 400, fields);
  }
}

/** 401: we don't know who you are (no login, expired or fake token). */
export class UnauthorizedError extends AppError {
  constructor(message = "You need to log in") {
    super(message, 401);
  }
}

/** 404: the thing you asked for doesn't exist. */
export class NotFoundError extends AppError {
  constructor(resource = "Resource") {
    super(`${resource} not found`, 404);
  }
}

/** 409: the input is valid, but it breaks a rule or clashes with existing data. */
export class ConflictError extends AppError {
  constructor(message: string, fields?: FieldErrors) {
    super(message, 409, fields);
  }
}

/** 429: too many tries in a short time. */
export class TooManyRequestsError extends AppError {
  constructor(message: string) {
    super(message, 429);
  }
}

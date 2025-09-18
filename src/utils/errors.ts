
import { ErrorMessages, StatusCodes } from "../config/appContants";

// ✅ Common base error for all custom errors
export class AppError extends Error {
  public statusCode: number;
  public logError: boolean;
  public data?: any;

  constructor(
    message: string,
    statusCode: number,
    data?: any,
    logError: boolean = true
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.data = data;
    this.logError = logError;
  }
}

// ✅ Validation error
export class ValidationError extends AppError {
  constructor(
    data: any,
    message: string = ErrorMessages.VALIDATION_FAILED,
    statusCode: number = StatusCodes.VALIDATION_FAILED,
    logError: boolean = true
  ) {
    super(message, statusCode, data, logError);
  }
}

// ✅ Operational error (general-purpose)
export class OperationalError extends AppError {
  constructor(
    statusCode: number = StatusCodes.ACTION_FAILED,
    message: string = ErrorMessages.SERVER_ERROR,
    data?: any,
    logError: boolean = true
  ) {
    super(message, statusCode, data, logError);
  }
}

// ✅ Not Found error
export class NotFoundError extends AppError {
  constructor(
    message: string = ErrorMessages.NOT_FOUND,
    statusCode: number = StatusCodes.NOT_FOUND,
    logError: boolean = true
  ) {
    super(message, statusCode, undefined, logError);
  }
}

// ✅ Auth Failed error
export class AuthFailedError extends AppError {
  constructor(
    message: string = ErrorMessages.AUTHENTICATION_FAILED,
    statusCode: number = StatusCodes.AUTH_FAILED
  ) {
    // Don’t log normal 401s, only log forbidden (403)
    super(message, statusCode, undefined, statusCode === StatusCodes.FORBIDDEN);
  }
}


// import { ErrorMessages, StatusCodes } from "../config/appContants";

// export class ValidationError extends Error {
//   public data: any;
//   public logError: boolean;
//   public statusCode: number;

//   constructor(
//     data: any,
//     message: string = ErrorMessages.VALIDATION_FAILED,
//     logError: boolean = true,
//     statusCode: number = StatusCodes.VALIDATION_FAILED
//   ) {
//     super(message);
//     Object.setPrototypeOf(this, ValidationError.prototype);
//     this.name = this.constructor.name;
//     this.data = data;
//     this.logError = logError;
//     this.statusCode = statusCode;
//   }
// }

// export class OperationalError extends Error {
//   public data: any;
//   public logError: boolean;
//   public statusCode: number;

//   constructor(
//     statusCode: number = StatusCodes.ACTION_FAILED,
//     message: string = ErrorMessages.SERVER_ERROR,
//     data?: any,
//     logError: boolean = true
//   ) {
//     super(message);
//     Object.setPrototypeOf(this, OperationalError.prototype);
//     this.name = this.constructor.name;
//     this.data = data;
//     this.statusCode = statusCode;
//     this.logError = logError;
//   }
// }

// export class NotFoundError extends Error {
//   public logError: boolean;
//   public statusCode: number;

//   constructor(
//     statusCode: number = StatusCodes.NOT_FOUND,
//     message: string = ErrorMessages.NOT_FOUND,
//     logError: boolean = true
//   ) {
//     super(message);
//     Object.setPrototypeOf(this, NotFoundError.prototype);
//     this.name = this.constructor.name;
//     this.statusCode = statusCode;
//     this.logError = logError;
//   }
// }

// export class AuthFailedError extends Error {
//   public statusCode: number;
//   public logError: boolean;

//   constructor(
//     message: string = ErrorMessages.AUTHENTICATION_FAILED,
//     statusCode: number = StatusCodes.AUTH_FAILED
//   ) {
//     super(message);
//     Object.setPrototypeOf(this, AuthFailedError.prototype);
//     this.name = AuthFailedError.name;
//     this.statusCode = statusCode;
//     this.logError = statusCode === StatusCodes.FORBIDDEN;
//   }
// }

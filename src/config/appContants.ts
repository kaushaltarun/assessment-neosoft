export enum TokenType {
  ACCESS = "access",
  REFRESH = "refresh",
  RESET_PASSWORD = "resetPassword",
  VERIFY_EMAIL = "verifyEmail",
}


export enum GenderType {
  MALE = "Male",
  FEMALE = "Female",
}

export enum UserType {
  ADMIN = "Admin",
  CLIENT = "Client",
  PRECUREMENT_MANAGER = "Precurement_manager",
  INSPECTION_MANAGER= "Inspection_manager"
}

export enum UserRole{
  PRECUREMENT_MANAGER = "Precurement_manager",
  INSPECTION_MANAGER= "Inspection_manager",
  CLIENT="Client",
}

export enum CreatedByRole{
  ADMIN='Admin',
  PRECUREMENT_MANAGER = "Precurement_manager"
}



export enum DeviceType {
  IOS = "Ios",
  ANDROID = "Android",
  WEB = "Web",
}

export enum BannerStatus {
  PENDING = "pending",
  ACCEPTED = "accepted",
  REJECTED = "rejected",
}

export enum DealsService {
  RESTAURANTS = "Restaurants",
  BARS = "Bars",
  CANNABIS = "Cannabis",
  NIGHTLIFE = "Nightlife",
  SHOPPING = "Shopping",
  BEAUTY_SPA = "Beauty & Spas",
  ARTS_ENTERTAINMENT = "Arts & Entertainment",
  ACTIVE_LIFE = "Active Life",
  AUTOMOTIVE = "Automotive",
  HOTELS = "Hotels",
  BABY_KIDS = "Baby & Kids",
  PETS = "Pets",
  SPORTS_FITNESS = "Sports & Fitness",
  ELECTRONICS = "Electronics",
  WOMEN_CLOTHING = "Women's Clothing",
  MEN_CLOTHING = "Mens Clothing",
}

export enum BannerType {
  PROMOTED = "Promoted",
  CASUAL = "Casual",
}

export enum NotificationStatus {
  ENABLE = "Enable",
  DISABLE = "Disable",
}

export enum PushNotificationStatus {
  ENABLE = "Enable",
  DISABLE = "Disable",
}

export const SkillLevel = {
  BASIC: 0,
  ASTUTE: 1,
  EXPERT: 2,
} as const;

export enum WorkLocation {
  REMOTE = "remote",
  WORK = "work",
}

export enum AssignmentStatus {
  DRAFT = "draft",
  PROPOSED = "proposed",
  IN_PROCESS = "inProcess",
  COMPLETED = "completed",
}

export enum RequestStatus {
  RECEIVED = "received",
  PROPOSED = "proposed",
  REJECTED = "rejected",
}

export const SuccessMessages = {
  SUCCESS: "Success",
  LOGOUT: "You are successfully logged out",
  USER_SUCCESS: "User Created successfully",
  USER_PASSWORD: "Password changed successfully",
  CONTACT_US: "Report sent successfully",
  USER_LOCATION: "Location Updated Successfully",
  USER_DETAIL: "User Detail",
} as const;

export const UpdatedMessages = {
  SUCCESS: "Success",
  LOGOUT: "You are successfully logged out",
  USER_SUCCESS: "User Created successfully",
  USER_PASSWORD: "Password changed successfully",
  CONTACT_US: "Report sent successfully",
  USER_LOCATION: "Location Updated Successfully",
  NOTIFICATION_EDITED: "Notification Updated Successfully",
  USER_UPDATED: "User Profile Updated Successfully",
  MENUITEM_UPDATED: "Menuitem Updated Successfully",
} as const;

export const ErrorMessages = {
  USER_CREDENTIAL: "Please check your parameter",
  NOT_FOUND: "Not found",
  VALIDATION_FAILED: "Validation Failed, Kindly check your parameters",
  SERVER_ERROR: "Something went wrong, Please try again.",
  AUTHENTICATION_FAILED: "Please authenticate",
  UNAUTHORIZED: "You are not authorized to perform this action",
  EMAIL_ALREADY_EXIST: "This email already exists. Please try another.",
  EMAIL_NOT_FOUND: "Email not found",
  ACCOUNT_NOT_EXIST: "Account does not exist",
  WRONG_PASSWORD: "Password is Incorrect",
  ACCOUNT_DELETED: "Your account has been deleted by Admin",
  ACCOUNT_BLOCKED: "Your account has been blocked by Admin",
  USER_NOT_FOUND: "User not found",
  SKILL_ALREADY_EXIST: "Skill already exists with this name.",
  DATA_NOT_EXISTS: "Data does not exist",
  USER_ALREADY_EXIST: "User already exists",
  CONTACTUS_EMAIL_USER: "Please enter your registered email",
  USER_NAME_EXISTS: "User name already exists",
  VERIFY_USER: "Verify your email before login",
  USER_VERIFIED: "This email is already verified",
  USER_OLD_PASSWORD: "New password should not be same as old password",
  USER_REPORT: "You cannot perform this action",
  LOGOUT:"You are sucessfully loggedout",
  ORDER_ALREADY_EXISTS:"Order already exists for this client"
} as const;

export const StatusCodes = {
  SUCCESS: 200,
  CREATED: 201,
  ACTION_PENDING: 202,
  ACTION_COMPLETE: 204,

  VALIDATION_FAILED: 400,
  ACTION_FAILED: 400,
  AUTH_FAILED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  UNPROCESSABLE: 422,
  TOO_MANY_REQUESTS: 429,

  ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
} as const;

export const DeleteMessages = {
  USER_DELETED: "User Deleted Successfully",
  STORE_DELETED: "Store Deleted Successfully",
  NOTIFICATION_DELETED: "Notification Deleted Successfully",
  MENUITEM_DELETED: "Menuitem Deleted Successfully",
  ADMIN_DELETED_USER: "Admin Deleted User Successfully",
  ADMIN_BLOCKED_USER: "Admin Blocked User Successfully",
  ADMIN_UNBLOCKED_USER: "Admin Unblocked User Successfully",
  ADMIN_DELETED_REVIEW: "Admin Deleted Review Successfully",
} as const;

export enum PolicyType {
  PRIVACY = "privacy",
  COOKIE = "cookie",
  AGREEMENT = "agreement",
  WEB_CONDITIONS = "conditions",
}

export const SocialMedia = {
  TRUE: "true",
  FALSE: "false",
} as const;

export const SocialLogin = {
  GOOGLE_ID: "GoogleId",
  FACEBOOK_ID: "FacebookId",
  APPLE_ID: "AppleId",
} as const;

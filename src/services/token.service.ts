import jwt from 'jsonwebtoken';
import moment, { Moment } from 'moment';
import { ObjectId } from 'mongodb';
import config from '../config/config';
import {
  TokenType,
  UserType,
  StatusCodes,
  ErrorMessages,
  DeviceType,
} from '../config/appContants';
import {User,Token,Admin} from "../models"
import { OperationalError } from '../utils/errors';
import {IUser} from "../models/user.model"
import { IAdmin } from '../models/admin.model';
import { TokenDocument } from '../interface/token.interface';


// Typed payload for JWT
interface TokenPayload {
  exp: number;
  type: TokenType;
  id: string;
  role: UserType;
}

interface GenerateTokenData {
  tokenExpires: Moment;
  tokenType: TokenType;
  tokenId: ObjectId;
  userType: UserType;
}

interface SaveTokenData extends GenerateTokenData {
  token: string;
  deviceToken?: string;
  deviceType?: DeviceType;
  user: IUser | IAdmin 
}

export const generateToken = (
  data: GenerateTokenData,
  secret: string = config.jwt.secret
): string => {
  const payload: TokenPayload = {
    exp: data.tokenExpires.unix(),
    type: data.tokenType,
    id: data.tokenId.toHexString(),
    role: data.userType,
  };

  return jwt.sign(payload, secret);
};

// export const saveToken = async (
//   data: SaveTokenData
// ): Promise<typeof Token> => {
//   const tokenData: any = {
//     expires: data.tokenExpires.toDate(),
//     type: data.tokenType,
//     _id: data.tokenId,
//     device: {
//       type: data.deviceType,
//       token: data.deviceToken,
//     },
//     role: data.userType,
//     token: data.token,
//   };

//   switch (data.userType) {
//     case UserType.ADMIN:
//       tokenData.admin = data.user._id;
//       break;
//     case UserType.USER:
//       tokenData.user = data.user._id;
//     //   formatUser(data.user, data.userType);
//       break;
//   }

//   return Token.create(tokenData);
// };

export const saveToken = async (
  data: SaveTokenData
): Promise<TokenDocument> => {  
  const tokenData: any = {
    expires: data.tokenExpires.toDate(),
    type: data.tokenType,
    _id: data.tokenId,
    device: {
      type: data.deviceType,
      token: data.deviceToken,
    },
    role: data.userType,
    token: data.token,
  };

  switch (data.userType) {
    case UserType.ADMIN:
      tokenData.admin = data.user._id;
      break;
    case UserType.CLIENT:
      tokenData.user = data.user._id;
      break;
    case UserType.PRECUREMENT_MANAGER:
      tokenData.pm=data.user._id
      break;
       case UserType.INSPECTION_MANAGER:
      tokenData.im=data.user._id
      break;
      
  }

  return Token.create(tokenData) as any;

  // const createdToken = await Token.create(tokenData);
  // return createdToken;
};



export const generateAuthToken = async (
  user:IUser | IAdmin,
  userType: UserType,
  deviceToken?: string,
  deviceType?: DeviceType
): Promise<{ token: string; expires: Date }> => {
  const tokenExpires = moment().add(
    config.jwt.accessExpirationMinutes,
    'days' // typically minutes, not days
  );
  const tokenId = new ObjectId();
  const accessToken = generateToken({
    tokenExpires,
    tokenType: TokenType.ACCESS,
    userType,
    tokenId,
  });

  await saveToken({
    token: accessToken,
    tokenExpires,
    tokenId,
    deviceToken,
    deviceType,
    tokenType: TokenType.ACCESS,
    userType,
    user,
  });

  return { token: accessToken, expires: tokenExpires.toDate() };
};

// export const refreshAuth = async (
//   user: User | Admin | Doctor,
//   userType: UserType,
//   tokenId: string
// ): Promise<{ token: string; expires: Date }> => {
//   await Token.findByIdAndUpdate(tokenId, { isDeleted: true });
//   return generateAuthToken(user, userType);
// };

export const logout = async (tokenId: string) => {
  const token = await Token.findOne({ _id: tokenId, isDeleted: false });

  if (!token) {
    throw new OperationalError(
      StatusCodes.ACTION_FAILED,
      ErrorMessages.AUTHENTICATION_FAILED
    );
  }

  if (token.isDeleted) {
    throw new OperationalError(StatusCodes.NOT_FOUND, ErrorMessages.LOGOUT);
  }

  return Token.findByIdAndUpdate(tokenId, { isDeleted: true });
};

export const generateResetPasswordToken = async (
  email: string
): Promise<{ resetPasswordToken: string }> => {
  const user = await User.findOne({ email });

  if (!user)
    throw new OperationalError(
      StatusCodes.ACTION_FAILED,
      ErrorMessages.ACCOUNT_NOT_EXIST
    );

  if (user?.isDeleted)
    throw new OperationalError(
      StatusCodes.ACTION_FAILED,
      ErrorMessages.ACCOUNT_BLOCKED
    );

  const tokenId = new ObjectId();
  const tokenExpires = moment().add(
    config.jwt.resetPasswordExpirationMinutes,
    'minutes'
  );

  const resetPasswordToken = generateToken({
    tokenExpires,
    tokenType: TokenType.RESET_PASSWORD,
    userType: UserType.CLIENT,
    tokenId,
  });

  await saveToken({
    token: resetPasswordToken,
    tokenId,
    tokenExpires,
    tokenType: TokenType.RESET_PASSWORD,
    userType: UserType.CLIENT,
    user,
  });

  return { resetPasswordToken };
};



export const verifyResetPasswordToken = async (
  token: string
): Promise<typeof Token | null> => {
  const payload = jwt.verify(token, config.jwt.secret) as TokenPayload;

  return Token.findOne({
    _id: new ObjectId(payload.id),
    isDeleted: false,
  });
};

// export const generateEmailVerificationToken = async (
//   email: string
// ): Promise<{ verifyEmailToken: string }> => {
//   const user = await User.findOne({ email, isDeleted: false }).lean<IUser | null>();

//   if (!user)
//     throw new OperationalError(
//       StatusCodes.ACTION_FAILED,
//       ErrorMessages.ACCOUNT_NOT_EXIST
//     );

//   if (user.isDeleted)
//     throw new OperationalError(
//       StatusCodes.ACTION_FAILED,
//       ErrorMessages.ACCOUNT_BLOCKED
//     );

//   if (user.isVerified)
//     throw new OperationalError(
//       StatusCodes.ACTION_FAILED,
//       ErrorMessages.USER_VERIFIED
//     );

//   const tokenId = new ObjectId();
//   const tokenExpires = moment().add(
//     config.jwt.verifyEmailExpirationMinutes,
//     'minutes'
//   );

//   const verifyEmailToken = generateToken({
//     tokenExpires,
//     tokenType: TokenType.VERIFY_EMAIL,
//     userType: UserType.USER,
//     tokenId,
//   });

//   await saveToken({
//     token: verifyEmailToken,
//     tokenId,
//     tokenExpires,
//     tokenType: TokenType.VERIFY_EMAIL,
//     userType: UserType.USER,
//     user,
//   });

//   return { verifyEmailToken };
// };

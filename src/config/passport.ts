import { Strategy as JwtStrategy, ExtractJwt, StrategyOptions } from 'passport-jwt';
import config from './config';
import { TokenType, UserType } from './appContants';
import { Token } from '../models';
import { AuthFailedError } from '../utils/errors';
import { PassportStatic } from 'passport';


interface JwtPayload {
  id: string;
  type: string;
  role: string;
  iat?: number;
  exp?: number;
}

interface PopulatedToken {
  _id: string;
  isDeleted: boolean;
  role: string;
  doctor?: any;
  admin?: any;
  user?: any;
}


const jwtOptions: StrategyOptions = {
  secretOrKey: config.jwt.secret,
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
};


const jwtVerify = async (payload: JwtPayload, done: (error: any, user?: any, info?: any) => void) => {
  try {
    if (payload.type !== TokenType.ACCESS) {
      throw new AuthFailedError();
    }

    let token: any = null;

    if (payload.role === UserType.PRECUREMENT_MANAGER) {
      token = await Token.findOne({ _id: payload.id, isDeleted: false })
        .populate({ path: 'pm' })
        .lean();
    }

      if (payload.role === UserType.INSPECTION_MANAGER) {
      token = await Token.findOne({ _id: payload.id, isDeleted: false })
        .populate({ path: 'im' })
        .lean();
    }

    if (payload.role === UserType.ADMIN) {
      token = await Token.findOne({ _id: payload.id, isDeleted: false })
        .populate({ path: 'admin' })
        .lean();
    }

    if (payload.role === UserType.USER) {
      token = await Token.findOne({ _id: payload.id, isDeleted: false })
        .populate({ path: 'user' })
        .lean();

    //   if (token && token.user) {
    //     formatUserDB(token.user, token.role);
    //   }
    }

    if (!token) {
      return done(null, false);
    }

    return done(null, token);
  } catch (error) {
    return done(error, false);
  }
};


const jwtStrategy = new JwtStrategy(jwtOptions, jwtVerify);

export { jwtStrategy };

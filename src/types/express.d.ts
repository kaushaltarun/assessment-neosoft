import { Token } from "../models/token.model";

declare global {
  namespace Express {
    interface Request {
      token?: Token;
    }
  }
}

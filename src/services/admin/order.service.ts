import { Request } from "express";
import { Order, Token, Admin } from "../../models";
import { ILoginResponse, ILogin } from "../../interface/admin.interface";
import { ApiError } from "../../utils/errorhandler";
import { generateToken } from "../../utils/common";
import { IAdmin } from "../../models/admin.model";

interface PaginationData {
  limit: number;
  page: number;
}

const orderList = async (data: PaginationData): Promise<Object> => {
  let { limit, page } = data;
  let skip = limit * page;

  let [orderList, total] = await Promise.all([
    Order.find({
      isDeleted: false,
    })
      .limit(limit)
      .skip(skip)
      .lean(),
    Order.countDocuments({ isDeleted: false }),
  ]);

  return { orderList, total };
};



export { orderList };

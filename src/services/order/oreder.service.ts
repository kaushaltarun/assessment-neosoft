import { Request } from "express";
import { Order, Token, Admin,Checklist,User } from "../../models";
import { ApiError } from "../../utils/errorhandler";
import { IOrder ,IUpdateorder,IOrderRequest} from "../../interface/order.interface";
import { ErrorMessages, StatusCodes, UserType } from "../../config/appContants";
import { CreatedByRole } from "../../config/appContants";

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

const createOrder = async (data: IOrder, req: Request): Promise<void> => {

  const clientExist=await User.findOne({_id:data.client,isDeleted:false}).lean();

  if(!clientExist)
  {
    throw new ApiError(
      ErrorMessages.USER_NOT_FOUND,
      StatusCodes.ACTION_FAILED
    )
  }

  let tokenInfo = req.token;

  if (!tokenInfo) {
    throw new ApiError(ErrorMessages.USER_NOT_FOUND, StatusCodes.ACTION_FAILED);
  }

  const existingOrder = await Order.findOne({
    title: data.title,
    client: data.client,
    isDeleted: false,
  });

  if (existingOrder) {
    throw new ApiError(
      ErrorMessages.ORDER_ALREADY_EXISTS,
      StatusCodes.ACTION_FAILED
    );
  }
  let query: any = {
    ...data,
  };
  switch (tokenInfo.role) {
    case UserType.ADMIN:
      query.admin = tokenInfo?.admin;
      query.createdBy = CreatedByRole.ADMIN;
      break;
    case UserType.PRECUREMENT_MANAGER:
      query.pm = tokenInfo?.pm;
      query.createdBy = CreatedByRole.ADMIN;
      break;
      default:
        break;
  }

 let order= new Order({
    ...query,
  });
   
   if (data.checklistSections) {
    // data.checklistSections.length > 0
    let checklistInfo=await Checklist.create({
      order: order._id,
      sections: data.checklistSections,
    });
  
    order.checklist=checklistInfo._id
    await order.save();

  }

  return;
};

const submissionOrder=async():Promise<void> =>{
  
}

const getOrder=async(data:IOrderRequest):Promise<Object> =>{
  const order = await Order.findOne({
    _id: data.id,
    isDeleted: false,
  });

  if (!order) {
    throw new ApiError(
      ErrorMessages.DATA_NOT_EXISTS,
      StatusCodes.ACTION_FAILED
    );
  }

  return order
}


const updateOrder = async (data: IUpdateorder): Promise<void> => {
  const existingOrder = await Order.findOne({
   _id:data.id
  }).lean();

  if (!existingOrder) {
    throw new ApiError(
      ErrorMessages.DATA_NOT_EXISTS,
      StatusCodes.ACTION_FAILED
    );
  }
  
  await Order.findOneAndUpdate(
    {
        _id:existingOrder._id
    },
    {
      status:data.status
    },
    {
        new:true
    }
  )

  return;
};

export { orderList,createOrder,updateOrder,getOrder };

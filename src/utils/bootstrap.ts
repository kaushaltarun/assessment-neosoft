import { Admin} from "../models"; // assuming you have an IAdmin interface
import { IAdmin } from "../models/admin.model";
import { UserType } from "../config/appContants";

interface AdminDetails {
  email: string;
  password?: string;
  $setOnInsert?: {
    password: string;
  };
}

const createAdmin = async (adminDetails: AdminDetails): Promise<IAdmin | null> => {
  try {
    const adminData = await Admin.findOneAndUpdate(
      { email: adminDetails.email },
      adminDetails,
      { lean: true, upsert: true, new: true }
    );
    console.log("=================");
    return adminData;
  } catch (err) {
    console.error("**********************************************************************", err);
    return null;
  }
};

const run = async (): Promise<void> => {
  /*-------------------------------------------------------------------------------
   * add admin
   * -----------------------------------------------------------------------------*/
  const password = "$2a$10$w4mtbOH6SfPaksnI3uYsWe3EMMS/Q8.SPPCS8Tuzkb2BrkYSttTXG";

  const adminDetails: AdminDetails = {
    email: "admin@test.com",
    $setOnInsert: { password },
  };

  await createAdmin(adminDetails);
};

export default run;


export interface IUser{
    name:string;
    email:string;
    password:string;
    isDeleted:boolean;

}

export interface IAuthUser {
  id: number;
  email: string;
  role?: { id: number; name: string };   
  company?: { id: number; name: string }; 
}



export interface ILogin{
     user:string;
    password:string;
}

interface ILoginResponse {
  userData: Object; 
}




export interface IUser{
    name:string;
    id:number;
    email:string;
    password:string;
    isDeleted:boolean;
    companyId?:number;
    roleId?:number

}

export interface IAuthUser {
  id: number;
  email: string;
  role?: { id: number; name: string };   
  company?: { id: number; name: string }; 
}



export interface ILogin{
     email:string;
    password:string;
}
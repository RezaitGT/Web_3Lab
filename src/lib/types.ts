export type {User,UserDraft,UsersPage} from "./validation";
export type Role = "user" | "admin";
export type ActionResult<T> = {ok:true;data:T}|{ok:false;error:string;status:number;fields?:Record<string,string>};
export const PAGE_SIZE = 8;

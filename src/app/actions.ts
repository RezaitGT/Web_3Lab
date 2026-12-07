"use server";
import {auth} from "@/auth";
import {updateTag} from "next/cache";
import {createSchema,updateSchema} from "@/lib/validation";
import {mutateUser} from "@/lib/users-api";
import type {ActionResult,User} from "@/lib/types";
const unauthorized={ok:false,error:"Войдите в систему",status:401} satisfies ActionResult<never>;
export async function saveUser(id:unknown,input:unknown):Promise<ActionResult<User>>{
 const role=(await auth())?.user.role;
 if(!role)return unauthorized;
 const parsed=id===null?createSchema.safeParse(input):updateSchema.safeParse({id,draft:input});
 if(!parsed.success){
   const fields:Record<string,string>={};
   for(const issue of parsed.error.issues) fields[issue.path.filter(k=>k!=="draft").join(".")]=issue.message;
   return {ok:false,status:422,error:"Проверьте поля формы",fields};
 }
 const data=parsed.data;
 const draft="draft" in data?data.draft:data;
 const recordId="draft" in data?data.id:null;
 if(recordId!==null && recordId<0)return {ok:true,data:{...draft,id:recordId}};
 try {
   const user=await mutateUser(recordId===null?"POST":"PATCH",recordId??undefined,draft);
   if(!("firstName" in user))throw Error();
   updateTag("users");return {ok:true,data:user};
 }catch{return {ok:false,status:502,error:"Не удалось сохранить запись в DummyJSON"}}
}


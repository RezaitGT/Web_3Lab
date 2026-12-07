import {notFound,redirect} from "next/navigation";
import {auth} from "@/auth";
import {Editor} from "@/components/editor";
import {getUser,ApiError} from "@/lib/users-api";
import {idSchema} from "@/lib/validation";
export default async function Edit({params}:{params:Promise<{id:string}>}){
 if(!(await auth())?.user.role)redirect("/login");
 const {id:raw}=await params;
 const id=idSchema.safeParse(Number(raw));
 if(!id.success||String(id.data)!==raw)notFound();
 const user=id.data<0?undefined:await getUser(id.data).catch(e=>{if(e instanceof ApiError&&e.status===404)notFound();throw e});
 return <><h1>Редактирование пользователя</h1><Editor id={id.data} original={user}/></>;
}

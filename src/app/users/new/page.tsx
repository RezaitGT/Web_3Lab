import {redirect} from "next/navigation";
import {auth} from "@/auth";
import {Editor} from "@/components/editor";
export default async function Create(){
 if(!(await auth())?.user.role)redirect("/login");
 return <><h1>Новый пользователь</h1><Editor/></>;
}

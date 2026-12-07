"use client";
import {useRouter} from "next/navigation";
import {useUsersStore} from "./store-provider";
import {UserForm} from "./user-form";
import {saveUser} from "@/app/actions";
import type {User} from "@/lib/types";
export function Editor({id=null,original}:{id?:number|null;original?:User}){
 const router=useRouter();
 const local=useUsersStore(s=>id===null?undefined:s.changed[id]??s.added.find(u=>u.id===id));
 const deleted=useUsersStore(s=>id!==null&&s.deleted.includes(id));
 const put=useUsersStore(s=>s.put);
 const user=local??original;
 if(deleted||(id!==null&&!user))return <p>Пользователь отсутствует в текущем сеансе.</p>;
 return <UserForm user={user} onSave={draft=>saveUser(id,draft)} onSuccess={saved=>{
   const record=put(saved,id===null);router.push("/users/"+record.id);
 }}/>;
}

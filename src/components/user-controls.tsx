"use client";
import {useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";

import {useUsersStore} from "./store-provider";
import {RecordActions} from "./record-actions";
import {useRole} from "./role";
import type {User} from "@/lib/types";
export function AddUser(){return useRole()?<Link className="button" href="/users/new">+ Добавить</Link>:null}
export function UserControls({user,detail=false}:{user:User;detail?:boolean}){
 const role=useRole();
 const erase=useUsersStore(s=>s.erase);
 const router=useRouter();
 const [pending,setPending]=useState(false);
 const [error,setError]=useState("");
 async function remove(){
   if(!confirm("Удалить "+user.firstName+" "+user.lastName+"?"))return;
   setPending(true);setError("");
   try{
     const result=await fetch("/api/users/"+user.id,{method:"DELETE"});
     if(!result.ok){setError((await result.json()).error);return}
     erase(user.id);if(detail)router.push("/users");
   }catch{setError("Ошибка связи. Повторите попытку.")}finally{setPending(false)}
 }
 return <div><RecordActions id={user.id} role={role} detail={detail} pending={pending} onDelete={remove}/>{error&&<p role="alert">{error}</p>}</div>;
}


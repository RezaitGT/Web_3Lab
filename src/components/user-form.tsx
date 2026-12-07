"use client";
import {useState,type FormEvent} from "react";
import {createSchema,type UserDraft} from "@/lib/validation";
import type {User,ActionResult} from "@/lib/types";
const empty:UserDraft={firstName:"",lastName:"",email:"",username:"",phone:"",age:18,gender:"other",company:{name:"",title:""},address:{country:"",city:""}};
interface Props {user?:User;onSave:(draft:UserDraft)=>Promise<ActionResult<User>>;onSuccess:(user:User)=>void}
export function UserForm({user,onSave,onSuccess}:Props){
 const [errors,setErrors]=useState<Record<string,string>>({});
 const [message,setMessage]=useState("");
 const [pending,setPending]=useState(false);
 const initial=user??empty;
 async function submit(e:FormEvent<HTMLFormElement>){
   e.preventDefault();
   const form=new FormData(e.currentTarget);
   const fields=Object.fromEntries(form);
   const parsed=createSchema.safeParse({...fields,age:fields.age===""?undefined:Number(fields.age),
     company:{name:fields["company.name"],title:fields["company.title"]},address:{city:fields["address.city"],country:fields["address.country"]}});
   setMessage("");setErrors({});
   if(!parsed.success){
     setErrors(Object.fromEntries(parsed.error.issues.map(i=>[i.path.join("."),i.message])));return;
   }
   setPending(true);
   try {
     const result=await onSave(parsed.data);
     if(result.ok)onSuccess(result.data);
     else{setMessage(result.error);setErrors(result.fields??{})}
   }catch{setMessage("Не удалось отправить форму. Повторите попытку.")}
   finally{setPending(false)}
 }
 const input=(key:string,label:string,value:string|number,type="text")=><div>
   <label htmlFor={key}>{label}</label><input id={key} name={key} defaultValue={value} type={type}
     aria-invalid={Boolean(errors[key])} aria-describedby={errors[key]?key+"-error":undefined}/>
   {errors[key]&&<small role="alert" id={key+"-error"}>{errors[key]}</small>}</div>;
 return <form className="editor" noValidate onSubmit={submit}><fieldset disabled={pending}>
 {input("firstName","Имя",initial.firstName)}{input("lastName","Фамилия",initial.lastName)}
 {input("email","Email",initial.email,"email")}{input("username","Логин",initial.username)}
 {input("age","Возраст",initial.age,"number")}{input("phone","Телефон",initial.phone)}
 <label>Пол<select name="gender" defaultValue={initial.gender}><option value="other">Другой</option><option value="female">Женский</option><option value="male">Мужской</option></select></label>
 {input("company.name","Компания",initial.company.name)}{input("company.title","Должность",initial.company.title)}
 {input("address.city","Город",initial.address.city)}{input("address.country","Страна",initial.address.country)}
 </fieldset>{message&&<p role="alert">{message}</p>}<button className="primary" disabled={pending}>{pending?"Сохранение…":"Сохранить"}</button></form>
}

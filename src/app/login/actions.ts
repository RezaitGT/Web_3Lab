"use server";
import {signIn,signOut} from "@/auth";
import {AuthError} from "next-auth";
export async function login(_:string, form:FormData) {
  try { await signIn("credentials",{login:form.get("login"),password:form.get("password"),redirectTo:"/users"}); }
  catch(e) { if(e instanceof AuthError) return "Не удалось войти. Проверьте логин и пароль."; throw e; }
  return "";
}
export async function logout() { await signOut({redirectTo:"/users"}); }

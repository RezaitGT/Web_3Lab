"use client";
import {useActionState} from "react";
import {login} from "@/app/login/actions";
export function LoginForm(){
 const [error,action,pending]=useActionState(login,"");
 return <form className="editor" action={action}><label>Логин<input required name="login" autoComplete="username"/></label>
 <label>Пароль<input required type="password" name="password" autoComplete="current-password"/></label>
 {error && <p role="alert">{error}</p>}<button disabled={pending}>{pending?"Вход…":"Войти"}</button></form>
}

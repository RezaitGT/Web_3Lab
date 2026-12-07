import Link from "next/link";
import {auth} from "@/auth";
import {logout} from "./login/actions";
import {StoreProvider} from "@/components/store-provider";
import {RoleProvider} from "@/components/role";
import "./globals.css";
export const metadata={title:"Справочник пользователей"};
export default async function Layout({children}:{children:React.ReactNode}){
 const session=await auth();
 const role=session?.user.role??null;
 return <html lang="ru"><body><main className="container">
 <nav className="top"><Link href="/users">Справочник</Link>{session?
 <form action={logout}><span>{session.user.name}</span> <button>Выйти</button></form>:<Link href="/login">Войти</Link>}</nav>
 <RoleProvider role={role}><StoreProvider key={role??"guest"}>{children}</StoreProvider></RoleProvider>
 </main></body></html>;
}


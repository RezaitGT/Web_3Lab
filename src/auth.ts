import "server-only";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { z } from "zod";
const derive = promisify(scrypt);
const credentials = z.object({login:z.enum(["user","admin"]), password:z.string().min(1).max(128)});
export const {handlers,auth,signIn,signOut} = NextAuth({
  providers:[Credentials({
    credentials:{login:{label:"Логин"},password:{type:"password"}},
    async authorize(input) {
      const parsed=credentials.safeParse(input);
      if(!parsed.success) return null;
      const {login,password}=parsed.data;
      const encoded=login==="admin"?process.env.ADMIN_HASH:process.env.USER_HASH;
      if(!encoded || !/^[a-f0-9]{32}\.[a-f0-9]{128}$/.test(encoded)) return null;
      const [salt,hash]=encoded.split(".");
      const actual=await derive(password,salt,64);
      if(!Buffer.isBuffer(actual)||!timingSafeEqual(actual,Buffer.from(hash,"hex"))) return null;
      return {id:login,name:login==="admin"?"Администратор":"Пользователь",role:login};
    }
  })],
  pages:{signIn:"/login"},session:{strategy:"jwt",maxAge:8*60*60},
  callbacks:{
    jwt({token,user}) { if(user) token.role=user.role; return token; },
    session({session,token}) { if(token.role==="user" || token.role==="admin") session.user.role=token.role; return session; }
  }
});

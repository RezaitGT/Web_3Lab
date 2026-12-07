import {auth} from "@/auth";
import {NextResponse} from "next/server";
import {revalidateTag} from "next/cache";
import {idSchema} from "@/lib/validation";
import {mutateUser} from "@/lib/users-api";
export async function DELETE(request:Request,{params}:{params:Promise<{id:string}>}){
 const session=await auth();
 if(!session?.user.role)return NextResponse.json({error:"Войдите в систему"},{status:401});
 if(session.user.role!=="admin")return NextResponse.json({error:"Удаление доступно только администратору"},{status:403});
 const origin=request.headers.get("origin");
 if(origin&&origin!==new URL(process.env.AUTH_URL ?? request.url).origin)return NextResponse.json({error:"Источник запроса запрещён"},{status:403});
 const {id:raw}=await params;
 const id=idSchema.safeParse(Number(raw));
 if(!id.success||String(id.data)!==raw)return NextResponse.json({error:"Некорректный идентификатор"},{status:400});
 try {
   if(id.data>0){await mutateUser("DELETE",id.data);revalidateTag("users",{expire:0})}
   return new Response(null,{status:204});
 }catch{return NextResponse.json({error:"Не удалось удалить пользователя"},{status:502})}
}


import {beforeEach,it,expect,vi} from "vitest";
import {saveUser} from "@/app/actions";
const {session,mutate}=vi.hoisted(()=>({session:vi.fn(),mutate:vi.fn()}));
vi.mock("@/auth",()=>({auth:session}));
vi.mock("@/lib/users-api",()=>({mutateUser:mutate}));
vi.mock("next/cache",()=>({updateTag:vi.fn()}));
const valid={firstName:"Анна",lastName:"Соколова",email:"anna@example.org",age:20,gender:"female",phone:"",username:"anna",company:{name:"Лира",title:"Инженер"},address:{city:"Казань",country:"Россия"}};
beforeEach(()=>{vi.clearAllMocks();session.mockResolvedValue({user:{role:"user"}})});
it("гость получает отказ до обращения к API",async()=>{
 session.mockResolvedValue(null);expect(await saveUser(null,valid)).toMatchObject({ok:false,status:401});expect(mutate).not.toHaveBeenCalled();
});
it("сервер проверяет компанию перед изменением записи",async()=>{
 const result=await saveUser(1,{...valid,company:{name:"",title:"Инженер"}});
 expect(result).toMatchObject({ok:false,status:422,fields:{"company.name":"Для указанной должности введите компанию"}});
 expect(mutate).not.toHaveBeenCalled();
});
it("пользователь может сохранить корректное изменение",async()=>{
 mutate.mockResolvedValue({...valid,id:1});expect(await saveUser(1,valid)).toMatchObject({ok:true,data:{id:1}});
 expect(mutate).toHaveBeenCalledWith("PATCH",1,valid);
});

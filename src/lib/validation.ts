import { z } from "zod";
const text = (limit:number) => z.string().trim().max(limit, "Слишком длинное значение");
export const fields = z.object({
  firstName:text(80).min(1,"Введите имя"), lastName:text(80).min(1,"Введите фамилию"),
  age:z.number({error:"Введите возраст"}).int("Введите целое число").min(0,"Минимум 0").max(120,"Максимум 120"),
  gender:z.enum(["male","female","other"]),email:z.email("Введите корректный email"),
  phone:text(80),username:text(80),company:z.object({name:text(150),title:text(150)}),
  address:z.object({city:text(100),country:text(100)})
});
export const createSchema = fields.refine(v=>!v.company.title || !!v.company.name,{
  path:["company","name"],message:"Для указанной должности введите компанию"
});
export const idSchema = z.number().int().safe().refine(id=>id!==0,"Некорректный идентификатор");
export const updateSchema = z.object({id:idSchema,draft:createSchema});
export const userSchema = fields.extend({id:z.number().int().positive()});
export const pageSchema = z.object({users:z.array(userSchema),total:z.number().int().nonnegative(),skip:z.number(),limit:z.number()});
export type UserDraft = z.infer<typeof createSchema>;
export type User = z.infer<typeof userSchema>;
export type UsersPage = z.infer<typeof pageSchema>;

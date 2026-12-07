import {describe,it,expect,vi} from "vitest";
import {render,screen} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {UserForm} from "@/components/user-form";
import {UserFields} from "@/components/user-fields";
import {RecordActions} from "@/components/record-actions";
const person={id:1,firstName:"Анна",lastName:"Соколова",age:24,gender:"female",username:"anna",email:"anna@example.org",phone:"",address:{city:"Казань",country:"Россия"},company:{name:"Лира",title:"Инженер"}} satisfies import("@/lib/types").User;
it("карточка показывает переданные имя и email",()=>{
 render(<UserFields user={person}/>);expect(screen.getByRole("heading",{name:"Анна Соколова"})).toBeVisible();expect(screen.getByText(person.email)).toBeVisible();
});
describe("Форма",()=>{
 it("показывает ошибку рядом с именем и не отправляет пустую форму",async()=>{
 const save=vi.fn();render(<UserForm onSave={save} onSuccess={vi.fn()}/>);
 await userEvent.click(screen.getByRole("button",{name:"Сохранить"}));
 expect(screen.getByLabelText("Имя")).toHaveAccessibleDescription("Введите имя");expect(save).not.toHaveBeenCalled();
 });
 it("просит указать компанию для должности",async()=>{
 render(<UserForm user={person} onSave={vi.fn()} onSuccess={vi.fn()}/>);
 await userEvent.clear(screen.getByLabelText("Компания"));await userEvent.click(screen.getByText("Сохранить"));
 expect(screen.getByLabelText("Компания")).toHaveAccessibleDescription("Для указанной должности введите компанию");
 });
 it("отправляет исправленные данные",async()=>{
 const save=vi.fn().mockResolvedValue({ok:true,data:person});const done=vi.fn();
 render(<UserForm user={person} onSave={save} onSuccess={done}/>);
 await userEvent.clear(screen.getByLabelText("Город"));await userEvent.type(screen.getByLabelText("Город"),"Омск");
 await userEvent.click(screen.getByRole("button",{name:"Сохранить"}));
 expect(save).toHaveBeenCalledWith(expect.objectContaining({address:{city:"Омск",country:"Россия"}}));expect(done).toHaveBeenCalledWith(person);
 });
});
describe("Действия по роли",()=>{
 it("гость видит только ссылку просмотра",()=>{
 render(<RecordActions role={null} id={1} detail={false} pending={false} onDelete={vi.fn()}/>);
 expect(screen.getByRole("link",{name:"Подробнее"})).toBeVisible();expect(screen.queryByText("Изменить")).toBeNull();expect(screen.queryByText("Удалить")).toBeNull();
 });
 it("пользователь может изменить запись, кнопка удаления скрыта",()=>{
 render(<RecordActions role="user" id={1} detail pending={false} onDelete={vi.fn()}/>);
 expect(screen.getByRole("link",{name:"Изменить"})).toHaveAttribute("href","/users/1/edit");expect(screen.queryByRole("button",{name:"Удалить"})).toBeNull();
 });
 it("администратор вызывает удаление",async()=>{
 const remove=vi.fn();render(<RecordActions role="admin" id={1} detail pending={false} onDelete={remove}/>);
 await userEvent.click(screen.getByRole("button",{name:"Удалить"}));expect(remove).toHaveBeenCalledOnce();
 });
});

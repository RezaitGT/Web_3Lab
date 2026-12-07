import Link from "next/link";
import type {Role} from "@/lib/types";
export function RecordActions({id,role,detail,pending,onDelete}:{id:number;role:Role|null;detail:boolean;pending:boolean;onDelete:()=>void}){
 return <div className="card-actions">
 {!detail&&<Link className="button" href={"/users/"+id}>Подробнее</Link>}
 {role&&<Link className="button" href={"/users/"+id+"/edit"}>Изменить</Link>}
 {role==="admin"&&<button className="danger" disabled={pending} onClick={onDelete}>{pending?"Удаление…":"Удалить"}</button>}
 </div>
}

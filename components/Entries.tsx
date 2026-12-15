import {profile} from "../data/profile"

export function Entries({title,items}:{title:string,items:typeof profile.experience}){
  if(!items.length)return null
  return <div className="entries">
    <h3>{title}</h3>
    {items.map(([date,name,detail])=><article key={name+date} className="grid gap-2 md:grid-cols-[30%_1fr]">
      <span>{date}</span>
      <div><h4>{name}</h4><p>{detail}</p></div>
    </article>)}
  </div>
}

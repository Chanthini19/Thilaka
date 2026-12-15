import Image from "next/image"
import { chapters, profile } from "../data/profile"
import cover from "../public/cover.png"
import portrait from "../public/portrait.png"
import photos from "../public/chapters.png"

export function Photo({ index }: { index: number }) {
  return <span className="photo" aria-hidden="true">
    <Image src={photos} alt="" sizes="1536px"
      style={{ transform: `translate(${-(index%3)*100/3}%, ${-Math.floor(index/3)*50}%)` }} />
  </span>
}

export function Hero() {
  const [role, department] = profile.headline.split(", ")
  return <section id="top" className="showcase" aria-label="Portfolio contents">
    <div className="collection">
      <a className="cover" href="#about">
        <Image src={cover} alt="" priority sizes="(max-width:760px) 94vw, 520px"/>
        <h1>Portfolio</h1>
        <p>{profile.name}</p>
        <div>
          <strong>{role}</strong>
          {department}<br/>{profile.experience[0][2]}
        </div>
      </a>
      <div className="spreads">
        {chapters.map(({ id, title, caption }, i) =>
          <a key={id} className={`spread spread-${id}`} href={"#" + id}>
            {i === 0
              ? <span className="headshot"><Image src={portrait} alt={profile.name} sizes="230px"/></span>
              : <Photo index={i}/>}
            <div className="summary">
              <div className="folio">
                <span>0{i+1}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3 13 13 3M3 3h10v10"/>
                </svg>
              </div>
              <h2>{title}</h2>
              <p>{caption}</p>
            </div>
          </a>
        )}
      </div>
    </div>
  </section>
}

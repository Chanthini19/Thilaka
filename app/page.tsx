import {Header} from "../components/Header"
import {Hero,Photo} from "../components/Hero"
import {Entries} from "../components/Entries"
import {Contact} from "../components/Contact"
import {profile as p,papers} from "../data/profile"

export default function Home(){
  return <>
    <Header/>
    <main>
      <Hero/>
      <section className="block-section introduction" id="about">
        <Photo index={0}/>
        <div>
        <h2>About me</h2>
        <p className="max-w-4xl text-lg md:text-2xl">{p.about}</p>
        <div className="mt-10 flex flex-wrap gap-8 font-semibold underline underline-offset-8">
          <a href="#experience">Experience ↓</a><a href="#education">Education ↓</a>
        </div>
        </div>
      </section>
      <section className="block-section" id="skills">
        <h2>Skills</h2>
        <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
          {Object.entries(p.skills).map(([key,list])=><div key={key}>
            <h3>{key}</h3>
            {list.map(skill=><p className="mt-3" key={skill}>{skill}</p>)}
          </div>)}
        </div>
      </section>
      <section id="research" className="block-section">
        <h2>Research</h2>
        <ul className="flex flex-wrap gap-3 mb-12">{p.research.map(r=><li className="border rounded-full px-5 py-3" key={r}>{r}</li>)}</ul>
        <h3>Working papers</h3>
        {papers.map(t=><p key={t} className="mt-4">{t}</p>)}
      </section>
      <section id="portfolio" className="block-section">
        <h2>Publications &amp; patents</h2>
        <Entries title="Selected publications" items={p.publications}/>
        <Entries title="Patent applications" items={p.patents}/>
      </section>
      <section className="block-section" id="experience">
        <h2>Experience</h2>
        <Entries title="Teaching appointments" items={p.experience}/>
      </section>
      <section className="block-section" id="education">
        <h2>Education</h2>
        <p className="mb-10 font-semibold">{p.achievements[0]}</p>
        <Entries title="Degrees" items={p.education}/>
        <Entries title="Certifications" items={p.certifications}/>
        <Entries title="Selected professional development" items={p.development}/>
      </section>
      <Contact/>
    </main>
    <footer className="flex flex-wrap justify-between gap-5 bg-black text-white py-10 px-[8.5vw]">
      <span>© {p.name}</span><a href="#top">Back to top ↑</a>
    </footer>
  </>
}

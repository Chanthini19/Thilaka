import Image from "next/image"
import { profile } from "../data/profile"
import portrait from "../public/portrait.png"

export function Hero() {
  const { name, links, institution } = profile
  return <section id="top" className="hero" aria-labelledby="profile-name">
    <div className="hero-inner">
      <div className="portrait">
        <Image src={portrait} alt={name} preload sizes="(max-width: 720px) 240px, 380px" />
      </div>
      <div className="bio">
        <h1 id="profile-name">{name}</h1>
        <p className="role">Assistant Professor<br/>Computer Applications</p>
        <p>{institution}<br/>Kattankulathur</p>
      </div>
      <div className="connect">
        <a href="#contact">Connect with me</a>
        <a href={"mailto:" + links.email}>{links.email}</a>
        <a href={"tel:" + links.phone} aria-label={"Call " + name}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 3h4l2 5-3 2a16 16 0 0 0 7 7l2-3 5 2v4q0 2-3 1C10 20 4 14 3 6Q2 3 4 3Z"/>
          </svg>
        </a>
      </div>
    </div>
  </section>
}

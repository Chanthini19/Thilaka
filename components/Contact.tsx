import {profile as p} from "../data/profile"
export function Contact(){
  return <section id="contact" className="block-section grid gap-10 md:grid-cols-2">
    <div><h2>Contact me</h2>
      <address className="grid gap-3 not-italic">
        <a href={"mailto:"+p.links.email}>{p.links.email}</a>
        <a href={"tel:"+p.links.phone}>{p.links.phone}</a>
      </address>
    </div>
    <form className="grid gap-5">
      <label>Name<input autoComplete="name" name="name"/></label>
      <label>Email<input autoComplete="email" type="email" name="email"/></label>
      <label>Message<textarea rows={4} name="message"/></label>
      <p>Message sending is unavailable. Please use the email link to get in touch.</p>
      <button disabled type="button">Send message</button>
    </form>
  </section>
}

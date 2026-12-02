import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Menu, X, House, KeyRound, Building2, MapPinned, BriefcaseBusiness, ShieldCheck, Phone, Mail, MapPin, Check, ChevronDown, MessageCircle, ArrowRight } from "lucide-react";
import "./style.css";

const phone = "+2348034055634";
const email = "whitebondlimited@gmail.com";
const whatsapp = "https://wa.me/2348034055634";
const whiteBondLogo = "https://res.cloudinary.com/dzzl28aef/image/upload/v1796213655/WhiteBond_Ltd_Blue_Corporate_Logo_mmrlhs.png";
const services = [
  { icon: House, title: "Property sales", text: "Guidance through the buying and selling process, from first conversation to a confident decision." },
  { icon: KeyRound, title: "Rentals & leasing", text: "Find a place to call home or connect with the right tenant for your property." },
  { icon: Building2, title: "Property management", text: "Practical support for property owners, including tenant and property coordination." },
  { icon: MapPinned, title: "Land & investment", text: "Explore land opportunities and make more informed property investment decisions." },
  { icon: BriefcaseBusiness, title: "Real estate consultancy", text: "Clear, considered advice to help you navigate property decisions and opportunities." },
  { icon: ShieldCheck, title: "Property advisory", text: "Support with the details, due diligence conversations and next steps that matter." }
];
const categories = [
  { title: "Residential homes", desc: "Apartments, family homes and luxury residences.", image: "photo-1600607687939-ce8a6c25118c", tag: "LIVE BEAUTIFULLY" },
  { title: "Land & plots", desc: "Explore land opportunities for your next move.", image: "photo-1500382017468-9049fed747ef", tag: "BUILD YOUR FUTURE" },
  { title: "Commercial spaces", desc: "Spaces to support business, work and growth.", image: "photo-1497366754035-f200968a6e72", tag: "MAKE ROOM TO GROW" }
];
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({name:"", email:"", interest:"Buying a property", message:""});
  const nav = ["Home","About","Services","Properties","Contact"];
  const go = (id) => { document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:"smooth"}); setMenuOpen(false); };
  const submit = (e) => {
    e.preventDefault();
    const body = `Name: ${form.name}%0AEmail: ${form.email}%0AInterest: ${form.interest}%0A%0A${encodeURIComponent(form.message)}`;
    window.location.href = `mailto:${email}?subject=Website enquiry from ${encodeURIComponent(form.name)}&body=${body}`;
    setSent(true);
  };
  return <div>
    <div className="topline"><div className="wrap topinner"><span>Real estate, made more considered.</span><div><a href={`tel:${phone}`}><Phone size={13}/> +234 803 405 5634</a><a href={`mailto:${email}`}><Mail size={13}/> {email}</a></div></div></div>
    <header className="header"><div className="wrap navrow">
      <a className="brand" href="#home"><img src={whiteBondLogo} alt="WhiteBond Ltd logo"/><span className="brandtext"><b>WHITEBOND</b><small>LIMITED</small></span></a>
      <nav className={menuOpen ? "navlinks open" : "navlinks"}>{nav.map(n=><button key={n} onClick={()=>go(n)}>{n}</button>)}</nav>
      <button className="navcta" onClick={()=>go("contact")}>Let’s talk <ArrowUpRight size={16}/></button>
      <button className="hamb" aria-label="Toggle navigation" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </div></header>
    <main>
      <section className="hero" id="home"><div className="heroimage"></div><div className="herooverlay"></div><div className="wrap herocontent">
        <div className="eyebrow light"><span></span> YOUR PROPERTY PARTNER</div>
        <h1>Find your place.<br/><em>Build your future.</em></h1>
        <p>Thoughtful real estate services for every move — whether you’re buying, selling, renting or investing.</p>
        <div className="heroactions"><button className="btn btn-gold" onClick={()=>go("properties")}>Explore opportunities <ArrowUpRight size={17}/></button><button className="textlink lightlink" onClick={()=>go("services")}>Discover our services <ArrowRight size={16}/></button></div>
        <div className="herofoot"><span>01 / PROPERTY. PEOPLE. POSSIBILITY.</span><span>LAGOS · NIGERIA</span></div>
      </div><div className="herovertical">WHITEBOND LTD — REAL ESTATE & CONSULTANCY</div></section>
      <section className="intro section" id="about"><div className="wrap introgrid">
        <div><div className="eyebrow"><span></span> ABOUT WHITEBOND</div><h2>Property is more than a place.<br/><em>It’s what comes next.</em></h2></div>
        <div className="introcopy"><p className="lead">At WhiteBond Ltd, we believe every property decision deserves clarity, care and a trusted partner.</p><p>We bring together property sales, rentals, management and real estate consultancy to help individuals, families and businesses move forward with confidence.</p><button className="underlink" onClick={()=>go("contact")}>Get to know us <ArrowUpRight size={16}/></button></div>
      </div></section>
      <section className="services section" id="services"><div className="wrap"><div className="sectionhead"><div><div className="eyebrow"><span></span> WHAT WE DO</div><h2>Real estate services,<br/><em>thoughtfully delivered.</em></h2></div><p>From finding the right property to managing what you own, we’re here to make the process simpler.</p></div>
        <div className="servicegrid">{services.map((s,i)=><article className="service" key={s.title}><div className="serviceicon"><s.icon size={23}/></div><span className="number">0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p><button onClick={()=>go("contact")} aria-label={`Enquire about ${s.title}`}><ArrowUpRight size={18}/></button></article>)}</div>
      </div></section>
      <section className="properties section" id="properties"><div className="wrap"><div className="sectionhead"><div><div className="eyebrow"><span></span> EXPLORE POSSIBILITIES</div><h2>Space for every<br/><em>next chapter.</em></h2></div><p>Tell us what you’re looking for. We’ll help you explore options that fit your plans.</p></div>
        <div className="categorygrid">{categories.map((c,i)=><article className="category" key={c.title}><div className="categoryimg" style={{backgroundImage:`url(https://images.unsplash.com/${c.image}?auto=format&fit=crop&w=1000&q=85)`}}><span>{c.tag}</span></div><div className="categorybottom"><div><h3>{c.title}</h3><p>{c.desc}</p></div><button onClick={()=>{setForm({...form,interest:c.title});go("contact")}} aria-label={`Enquire about ${c.title}`}><ArrowUpRight/></button></div></article>)}</div>
        <p className="note">Property images are illustrative. Contact WhiteBond Ltd for current availability, details and pricing.</p>
      </div></section>
      <section className="statement"><div className="wrap statementinner"><div className="eyebrow light"><span></span> THE WHITEBOND APPROACH</div><h2>Good property decisions<br/>start with <em>good people.</em></h2><p>Personal attention. Clear communication. A partner you can reach.</p><button className="btn btn-outline" onClick={()=>go("contact")}>Start a conversation <ArrowUpRight size={17}/></button></div></section>
      <section className="faq section"><div className="wrap faqgrid"><div><div className="eyebrow"><span></span> GOOD TO KNOW</div><h2>Let’s clear<br/><em>things up.</em></h2><p className="faqintro">A few quick answers about working with WhiteBond Ltd.</p></div><div className="faqs">{[
        ["What property services do you offer?","We support property sales, rentals and leasing, property management, land opportunities and real estate consultancy."],
        ["Can I contact you about a specific property?","Absolutely. Send us the property details or tell us what you’re looking for, and our team can guide the next conversation."],
        ["How do I get started?","Call, email or use the enquiry form on this page. Share what you need and how best to reach you."]
      ].map(([q,a],i)=><div className="faqitem" key={q}><button onClick={()=>setActiveFaq(activeFaq===i?-1:i)}><span>0{i+1}</span>{q}<ChevronDown className={activeFaq===i?"rot":""}/></button>{activeFaq===i&&<p>{a}</p>}</div>)}</div></div></section>
      <section className="contact section" id="contact"><div className="wrap contactgrid"><div className="contactleft"><div className="eyebrow light"><span></span> YOUR NEXT MOVE STARTS HERE</div><h2>Let’s talk<br/><em>property.</em></h2><p>Have a question, a property to discuss or a plan you’re ready to explore? We’d love to hear from you.</p>
        <div className="contactdetails"><a href={`tel:${phone}`}><span><Phone size={18}/></span><div><small>CALL US</small><b>+234 803 405 5634</b></div></a><a href={`mailto:${email}`}><span><Mail size={18}/></span><div><small>EMAIL US</small><b>whitebondlimited@gmail.com</b></div></a><div><span><MapPin size={18}/></span><div><small>VISIT US</small><b>Plot 1225 Ahmadu Bello Way, Suite 303,<br/>3rd Floor, Edo State House</b></div></div></div>
      </div><form className="contactform" onSubmit={submit}><div className="formtitle"><span>GET IN TOUCH</span><h3>Tell us what you have in mind.</h3></div><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name"/></label><label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>I'm interested in<select value={form.interest} onChange={e=>setForm({...form,interest:e.target.value})}><option>Buying a property</option><option>Selling a property</option><option>Renting / leasing</option><option>Property management</option><option>Land & investment</option><option>Real estate consultancy</option></select></label><label>Message<textarea rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="A little about what you're looking for..."/></label><button className="btn btn-blue" type="submit">Send enquiry <ArrowUpRight size={17}/></button><small className="formhint">{sent?"Your email app should open with your enquiry ready to send.":"This form opens your email app to send your enquiry directly to WhiteBond Ltd."}</small></form></div></section>
    </main>
    <footer><div className="wrap footergrid"><div><a className="brand footerbrand" href="#home"><img src={whiteBondLogo} alt=""/><span className="brandtext"><b>WHITEBOND</b><small>LIMITED</small></span></a><p>Property. People. Possibility.</p></div><div className="footernav">{nav.map(n=><button key={n} onClick={()=>go(n)}>{n}</button>)}</div><a className="whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Chat on WhatsApp</a></div><div className="wrap copyright"><span>© {new Date().getFullYear()} WhiteBond Ltd. All rights reserved.</span><span>Real Estate & Property Consultancy · Nigeria</span></div></footer>
    <a className="floatwa" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with WhiteBond on WhatsApp"><MessageCircle/></a>
  </div>
}
createRoot(document.getElementById("root")).render(<App/>);

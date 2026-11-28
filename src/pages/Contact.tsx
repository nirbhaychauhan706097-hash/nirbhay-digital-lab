import {Mail,Linkedin,Instagram,MessageCircle,ArrowUpRight,Send} from 'lucide-react';

const email='nirbhaychauhan706097@gmail.com';
const phoneDisplay='+91 82659 06174';
const whatsapp='https://wa.me/918265906174?text=Hi%20Nirbhay%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.';
const linkedin='https://www.linkedin.com/in/nirbhay-pratap-singh-440530380/';
const instagram='https://www.instagram.com/growthwithnirbhay__/';

export default function Contact(){
 return <main className="page wrap contact-page-v2" id="top">
  <div className="page-top"><span className="eyebrow">05 / THE NEXT CONNECTION</span><span className="mono muted">CONTACT / OPEN CHANNEL</span></div>
  <div className="contact-hero-v2">
   <div>
    <p className="eyebrow orange-text">OPEN TO IDEAS & COLLABORATION</p>
    <h1>LET’S BUILD<br/>SOMETHING<span>.</span></h1>
    <p className="contact-copy">Have an idea, project, collaboration or opportunity? Choose the channel that works best. I’m interested in thoughtful conversations around digital products, marketing, technology and learning.</p>
   </div>
   <div className="contact-orbit"><div className="contact-orbit-inner"><Send/><span>LET’S<br/>CONNECT</span></div></div>
   <small className="contact-orbit-caption">DIRECT / HUMAN / OPEN</small>
  </div>
  <section className="contact-channel-grid" aria-label="Contact channels">
   <a className="contact-channel email-channel" href={`mailto:${email}?subject=Portfolio%20Enquiry`}>
    <div className="contact-channel-icon"><Mail/></div><small>01 / EMAIL</small><h2>Send an email.</h2><p>{email}</p><span>WRITE TO ME <ArrowUpRight/></span>
   </a>
   <a className="contact-channel whatsapp-channel" href={whatsapp} target="_blank" rel="noreferrer">
    <div className="contact-channel-icon"><MessageCircle/></div><small>02 / WHATSAPP BUSINESS</small><h2>Let’s chat.</h2><p>{phoneDisplay}</p><span>OPEN WHATSAPP <ArrowUpRight/></span>
   </a>
   <a className="contact-channel linkedin-channel" href={linkedin} target="_blank" rel="noreferrer">
    <div className="contact-channel-icon"><Linkedin/></div><small>03 / LINKEDIN</small><h2>Connect professionally.</h2><p>linkedin.com/in/nirbhay-pratap-singh</p><span>VIEW LINKEDIN <ArrowUpRight/></span>
   </a>
   <a className="contact-channel instagram-channel" href={instagram} target="_blank" rel="noreferrer">
    <div className="contact-channel-icon"><Instagram/></div><small>04 / INSTAGRAM</small><h2>Follow the journey.</h2><p>@growthwithnirbhay__</p><span>OPEN INSTAGRAM <ArrowUpRight/></span>
   </a>
  </section>
  <p className="contact-privacy-note">By choosing a channel, you’ll open that service directly. Email, phone number and social links are displayed publicly on this portfolio.</p>
 </main>
}

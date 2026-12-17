import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { buildAdmissionWhatsAppUrl } from "@/lib/admission-whatsapp";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Academics", to: "/academics" },
  { label: "Facilities", to: "/facilities" },
  { label: "Admissions", to: "/admissions" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="utility-bar"><div className="container utility-bar__inner"><p>Managed by Saraswati Charitable Trust · Shivdah, Siwan</p><div className="utility-bar__links"><a href="tel:+919939690325"><Phone size={13} />9939690325</a><a href="mailto:Londonmodelgps@gmail.com">Londonmodelgps@gmail.com</a></div></div></div>
    <header className="site-header"><div className="container site-header__inner">
      <Link className="brand-lockup" to="/" onClick={() => setOpen(false)}><img className="brand-lockup__seal" src="/school-media/photos/school-logo.webp" alt="London Model Global Public School logo" width={56} height={56} /><span className="brand-lockup__text"><strong>London Model</strong><span>Global Public School</span></span></Link>
      <button className="menu-toggle" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
      <nav className={`site-nav${open ? " site-nav--open" : ""}`} aria-label="Main navigation">{navItems.map((item) => <Link key={item.to} to={item.to} activeProps={{ className: "is-active" }} onClick={() => setOpen(false)}>{item.label}</Link>)}</nav>
      <Link className="button button--nav" to="/admissions">Apply Now <ArrowRight size={15} /></Link>
    </div></header>
  </>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-main">
    <div className="footer-brand"><Link className="brand-lockup brand-lockup--footer" to="/"><img src="/school-media/photos/school-logo.webp" alt="London Model Global Public School logo" width={54} height={54} /><span className="brand-lockup__text"><strong>London Model</strong><span>Global Public School</span></span></Link><p className="footer-tagline">Learn <span>·</span> Grow <span>·</span> Achieve</p><p>Managed by Saraswati Charitable Trust</p></div>
    <div className="footer-links"><span>Explore</span>{navItems.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div>
    <div className="footer-contact"><span>Get in touch</span><a href="tel:+919939690325">9939690325</a><a href="tel:+918789093899">8789093899</a><a href="mailto:Londonmodelgps@gmail.com">Londonmodelgps@gmail.com</a><small>Shivdah, Tarwara Maharajganj Main Road,<br />Siwan, Bihar – 841506</small></div>
    <div className="footer-admission"><span className="footer-admission__dot" /><strong>Admissions open</strong><span>Session 2027–28</span><Link to="/admissions">Enquire now <ArrowRight size={14} /></Link></div>
  </div><div className="footer-bottom"><div className="container footer-bottom__inner"><span>© 2027 London Model Global Public School</span><span>Managed by Saraswati Charitable Trust</span><Link to="/">Back to home ↑</Link></div></div></footer>;
}

function WhatsAppIcon() { return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="19" height="19"><path d="M20.52 3.48A11.83 11.83 0 0 0 12.08 0C5.55 0 .24 5.3.24 11.83c0 2.08.54 4.12 1.56 5.92L.15 24l6.4-1.68a11.8 11.8 0 0 0 5.52 1.4h.01c6.52 0 11.83-5.3 11.83-11.83 0-3.16-1.23-6.13-3.4-8.41ZM12.08 21.7a9.83 9.83 0 0 1-5.01-1.37l-.36-.21-3.8 1 1.02-3.7-.24-.38a9.82 9.82 0 0 1-1.5-5.2c0-5.46 4.45-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.85 9.85 0 0 1 2.9 7.02c0 5.46-4.45 9.9-9.92 9.9Zm5.43-7.41c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.28-.47-2.43-1.5-.9-.8-1.51-1.8-1.69-2.1-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.07-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.13 4.54.72.31 1.28.5 1.72.64.73.23 1.39.2 1.91.12.58-.09 1.77-.73 2.02-1.43.25-.71.25-1.32.18-1.44-.08-.13-.28-.2-.58-.36Z" /></svg>; }
export function FloatingButtons() { return <div className="floating-contact" aria-label="Quick contact"><a className="floating-contact__button floating-contact__button--whatsapp" href="https://wa.me/919939690325" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><WhatsAppIcon /><span>WhatsApp</span></a><a className="floating-contact__button floating-contact__button--call" href="tel:+919939690325" aria-label="Call London Model Global Public School"><Phone size={19} /><span>Call school</span></a></div>; }

export function SiteLayout({ children }: { children: ReactNode }) { return <><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content">{children}</main><Footer /><FloatingButtons /></>; }

export function PageHero({ eyebrow, title, summary }: { eyebrow: string; title: ReactNode; summary: string }) { return <section className="page-hero"><div className="container page-hero__inner"><p className="eyebrow eyebrow--light"><span />{eyebrow}</p><h1>{title}</h1><p>{summary}</p></div><div className="page-hero__orb" /></section>; }

export function AdmissionForm({ compact = false, submitLabel = "Continue to WhatsApp" }: { compact?: boolean; submitLabel?: string }) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const url = buildAdmissionWhatsAppUrl({ fatherName: String(data.get("fatherName") ?? ""), studentName: String(data.get("studentName") ?? ""), mobile: String(data.get("mobile") ?? ""), address: String(data.get("address") ?? ""), classApplyingFor: String(data.get("classApplyingFor") ?? ""), message: String(data.get("message") ?? "") });
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return <form className="enquiry-form" onSubmit={submit}>
    <div className="form-row"><label className="form-field"><span>Father name <i>*</i></span><input name="fatherName" autoComplete="name" required placeholder="Father’s full name" /></label><label className="form-field"><span>Student name <i>*</i></span><input name="studentName" required placeholder="Student’s full name" /></label></div>
    <div className="form-row"><label className="form-field"><span>Mobile number <i>*</i></span><input name="mobile" type="tel" autoComplete="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" required placeholder="10-digit mobile number" /><small>Enter a valid 10-digit Indian number.</small></label><label className="form-field"><span>Class applying for <i>*</i></span><select name="classApplyingFor" defaultValue="" required><option value="" disabled>Select a class</option>{["Play Group", "Nursery", "Kindergarten", "Class I", "Class II", "Class III", "Class IV", "Class V", "Class VI", "Class VII", "Class VIII"].map((grade) => <option key={grade}>{grade}</option>)}</select></label></div>
    <label className="form-field form-field--full"><span>Address <i>*</i></span><textarea name="address" rows={2} autoComplete="street-address" required placeholder="Enter your full address" /></label>
    {!compact && <label className="form-field form-field--full"><span>Message <small>(optional)</small></span><textarea name="message" rows={3} placeholder="Anything you’d like us to know?" /></label>}
    <button className="button button--submit" type="submit">{submitLabel} <ArrowRight size={17} /></button><p className="form-privacy">Your enquiry opens in WhatsApp. This website does not store your details.</p>
  </form>;
}

export function PrincipalCard({ home = false }: { home?: boolean }) {
  return <article className={`principal-card${home ? " principal-card--home" : ""}`}>
    <img src="/school-media/photos/principal-praveen-kumar.webp" alt="Praveen Kumar, Principal" width={717} height={734} loading="lazy" />
    <div className="principal-card__copy"><p className="eyebrow"><span />Principal</p><h3>Praveen Kumar</h3><p className="principal-card__qualification">D. El. Ed</p><p className="principal-card__message">A supportive presence in the school community, encouraging students to approach learning with curiosity, confidence, and care.</p></div>
  </article>;
}

export function FounderCard() {
  return <article className="principal-card founder-card-home">
    <img src="/school-media/photos/founder-dr-s-p-singh.webp" alt="Dr. S. P. Singh, Founder and Director" width={705} height={711} loading="lazy" />
    <div className="principal-card__copy"><p className="eyebrow"><span />Founder &amp; Director</p><h3>Dr. S. P. Singh</h3><p className="principal-card__qualification">M. Tech, MBA, Ph.Ed</p><p className="principal-card__message">With a strong educational foundation and a commitment to thoughtful leadership, Dr. Singh supports the school’s aim to help every child learn, grow, and achieve.</p></div>
  </article>;
}

export function AdmissionPopup() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (window.sessionStorage.getItem("lmgps-admission-popup-seen")) return;
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem("lmgps-admission-popup-seen", "true");
      setOpen(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);
  if (!open) return null;
  const close = () => { window.sessionStorage.setItem("lmgps-admission-popup-seen", "true"); setOpen(false); };
  return <div className="admission-popup-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
    <section className="admission-popup" role="dialog" aria-modal="true" aria-labelledby="admission-popup-title">
      <button className="admission-popup__close" type="button" onClick={close} aria-label="Close admission enquiry">×</button>
      <div className="admission-popup__visual"><img src="/school-media/photos/school-building.webp" alt="London Model Global Public School building" width={716} height={1011} /><span>Play Group to Class VIII</span></div>
      <div className="admission-popup__content"><p className="eyebrow"><span />Session 2027–28</p><h2 id="admission-popup-title">Admissions open</h2><p className="admission-popup__school">London Model Global Public School</p><p className="admission-popup__intro">Give your child a bright future with quality education.</p><AdmissionForm submitLabel="Submit admission enquiry" /></div>
    </section>
  </div>;
}

export const galleryPhotos = [
  { src: "/school-media/photos/school-building.webp", title: "Our school building", category: "School" },
  { src: "/school-media/photos/classroom.webp", title: "A bright classroom", category: "Classrooms" },
  { src: "/school-media/photos/classroom-board.webp", title: "Learning in the classroom", category: "Classrooms" },
  { src: "/school-media/photos/classroom-mural.webp", title: "Colourful classroom mural", category: "Facilities" },
  { src: "/school-media/photos/painted-stairwell.webp", title: "A welcoming school space", category: "Facilities" },
  { src: "/school-media/photos/school-banner.webp", title: "London Model school sign", category: "School" },
  { src: "/school-media/photos/annual-event.webp", title: "Students at a school event", category: "Events" },
  { src: "/school-media/photos/janmashtami-1.webp", title: "Janmashtami celebration", category: "Activities" },
  { src: "/school-media/photos/janmashtami-2.webp", title: "Students celebrating together", category: "Activities" },
  { src: "/school-media/photos/janmashtami-wide-1.webp", title: "A school celebration", category: "Events" },
  { src: "/school-media/photos/janmashtami-wide-2.webp", title: "Festive school moments", category: "Events" },
  { src: "/school-media/photos/admission-2027.webp", title: "Admissions open 2027–28", category: "School" },
  { src: "/school-media/photos/school-sign.webp", title: "Admissions information", category: "School" },
  { src: "/school-media/photos/school-brochure.webp", title: "School information brochure", category: "School" },
];

export function PhotoGallery({ preview = false }: { preview?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const photos = preview ? galleryPhotos.slice(0, 6) : galleryPhotos;
  return <><div className="school-gallery">{photos.map((photo, index) => <button className="school-gallery__item" key={photo.src} type="button" onClick={() => setSelected(index)} aria-label={`View ${photo.title}`}><img src={photo.src} alt={photo.title} loading="lazy" /><span className="school-gallery__shade"><small>{photo.category}</small><strong>{photo.title}</strong></span></button>)}</div>{selected !== null && <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={photos[selected]?.title} onClick={() => setSelected(null)}><button className="gallery-lightbox__close" type="button" aria-label="Close photo" onClick={() => setSelected(null)}>×</button><button className="gallery-lightbox__step gallery-lightbox__step--prev" type="button" aria-label="Previous photo" onClick={(event) => { event.stopPropagation(); setSelected((selected + photos.length - 1) % photos.length); }}>‹</button>{photos[selected] && <img src={photos[selected].src} alt={photos[selected].title} onClick={(event) => event.stopPropagation()} />}<button className="gallery-lightbox__step gallery-lightbox__step--next" type="button" aria-label="Next photo" onClick={(event) => { event.stopPropagation(); setSelected((selected + 1) % photos.length); }}>›</button><p>{photos[selected]?.title}</p></div>}</>;
}

export function VideoGallery() { return <div className="school-video-grid">{Array.from({ length: 11 }, (_, index) => { const num = String(index + 1).padStart(2, "0"); return <figure className="school-video" key={num}><video controls preload="none" playsInline poster={`/school-media/videos/clip-${num}.jpg`} aria-label={`School video ${num}`}><source src={`/school-media/videos/clip-${num}.mp4`} type="video/mp4" /></video><figcaption>School video {num}</figcaption></figure>; })}</div>; }

export function ContactDetails() { return <div className="contact-card"><p className="contact-card__eyebrow">London Model Global Public School</p><h3>Come say hello.</h3><div className="contact-line"><span className="contact-line__icon"><MapPin size={19} /></span><p><strong>Our address</strong><span>Shivdah, Tarwara Maharajganj Main Road,<br />Siwan, Bihar – 841506</span></p></div><div className="contact-line"><span className="contact-line__icon"><Phone size={19} /></span><p><strong>Call the school</strong><a href="tel:+919939690325">9939690325</a><a href="tel:+918789093899">8789093899</a></p></div><div className="contact-line"><span className="contact-line__icon"><BookOpen size={19} /></span><p><strong>Email</strong><a href="mailto:Londonmodelgps@gmail.com">Londonmodelgps@gmail.com</a></p></div><div className="contact-card__actions"><a className="button button--navy" href="https://wa.me/919939690325" target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowRight size={16} /></a><a className="contact-email-link" href="mailto:Londonmodelgps@gmail.com">Send an email</a></div><p className="contact-card__managed">Managed by <strong>Saraswati Charitable Trust</strong></p></div>; }

export function MapEmbed() { return <div className="map-frame"><iframe title="Map to London Model Global Public School in Shivdah, Siwan" src="https://www.google.com/maps?q=London+Model+Global+Public+School%2C+Shivdah%2C+Tarwara+Maharajganj+Main+Road%2C+Siwan%2C+Bihar+841506&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><div className="map-label"><span><MapPin size={17} /></span><div><strong>Shivdah, Siwan</strong><small>Tarwara Maharajganj Main Road</small></div></div></div>; }

export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: ReactNode; text?: string }) { return <div className="section-heading section-heading--center"><p className="eyebrow"><span />{eyebrow}</p><h2 className="section-title">{title}</h2>{text && <p className="section-lead">{text}</p>}</div>; }

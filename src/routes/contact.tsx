import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AdmissionForm, ContactDetails, MapEmbed, PageHero, SiteLayout } from "@/components/school-site";

export const Route = createFileRoute("/contact")({ head: () => ({ meta: [{ title: "Contact Us | London Model Global Public School" }, { name: "description", content: "Contact London Model Global Public School in Shivdah, Siwan by phone, email, or WhatsApp." }] }), component: ContactPage });
function ContactPage() { return <SiteLayout><PageHero eyebrow="Contact us" title={<>We’d love to <em>hear from you.</em></>} summary="Reach out to learn more about the school or arrange an admission enquiry." />
  <section className="section contact-page"><div className="container"><div className="contact-layout"><ContactDetails /><MapEmbed /></div></div></section>
  <section className="section contact-admission"><div className="container contact-admission__inner"><div><p className="eyebrow"><span />Admission enquiry</p><h2 className="section-title">Let’s talk about <em>your child’s next step.</em></h2><p className="body-copy">Admissions are open for 2027–28, Play Group to Class VIII.</p></div><Link className="button button--navy" to="/admissions">Visit admissions <ArrowRight size={16} /></Link></div></section>
</SiteLayout>; }

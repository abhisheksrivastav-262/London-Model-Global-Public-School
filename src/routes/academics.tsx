import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, ClipboardCheck, GraduationCap, Languages, Lightbulb, Sparkles, Users } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PageHero, SectionHeading, SiteLayout } from "@/components/school-site";

export const Route = createFileRoute("/academics")({ head: () => ({ meta: [{ title: "Academics | London Model Global Public School" }, { name: "description", content: "Explore learning from Play Group to Class VIII at London Model Global Public School in Siwan." }] }), component: AcademicsPage });
const stages = [
  { title: "Play Group", grades: "Early learning", text: "A warm first step into learning, friendship, routines, and discovery.", icon: Sparkles },
  { title: "Nursery / Kindergarten", grades: "Foundational years", text: "Curiosity, confidence, language, and early skills grow together.", icon: BookOpen },
  { title: "Primary Education", grades: "Classes I–V", text: "Strong foundations support thoughtful, confident learners.", icon: Lightbulb },
  { title: "Middle School", grades: "Classes VI–VIII", text: "Progressive learning builds independence and prepares students for the next stage.", icon: GraduationCap },
];
function AcademicsPage() { return <SiteLayout><PageHero eyebrow="Academics" title={<>Every stage, <em>an opportunity.</em></>} summary="A learning journey from first discoveries through the middle-school years, for Play Group to Class VIII." />
  <section className="section academics-page"><div className="container"><SectionHeading eyebrow="Our programmes" title={<>Room to learn. <em>Space to grow.</em></>} text="London Model Global Public School follows the CBSE Curriculum, New Delhi, as stated in the school brochure." /><div className="academic-page-grid">{stages.map(({ title, grades, text, icon: Icon }, i) => <article className="academic-page-card" key={title}><div><span>0{i + 1}</span><Icon size={25} /></div><small>{grades}</small><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
  <section className="section academic-approach"><div className="container academic-approach__layout"><div><p className="eyebrow"><span />How we learn</p><h2 className="section-title">Strong foundations, <em>step by step.</em></h2><p className="body-copy">The school describes its approach as English-medium education with practical learning and regular assessments. Teachers guide students through lessons and support their academic development.</p><div className="approach-list"><p><Languages />English-medium education</p><p><ClipboardCheck />Regular tests and assessments</p><p><Users />Guidance from teachers</p></div><Link className="button button--navy" to="/admissions">Enquire about admission</Link></div><div className="academic-photos"><img src="/school-media/photos/classroom-board.webp" alt="Classroom board and lesson materials" loading="lazy" /><img src="/school-media/photos/classroom.webp" alt="Colourful early learning classroom" loading="lazy" /></div></div></section>
</SiteLayout>; }

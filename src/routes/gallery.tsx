import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PhotoGallery, SectionHeading, SiteLayout, VideoGallery } from "@/components/school-site";

export const Route = createFileRoute("/gallery")({ head: () => ({ meta: [{ title: "School Gallery | London Model Global Public School" }, { name: "description", content: "Photos and videos from classrooms, activities, school spaces, and events at London Model Global Public School." }] }), component: GalleryPage });
function GalleryPage() { return <SiteLayout><PageHero eyebrow="School life" title={<>Little moments.<br /><em>Lasting confidence.</em></>} summary="A look inside London Model Global Public School, from classroom spaces to student activities and celebrations." />
  <section className="section gallery-page"><div className="container"><SectionHeading eyebrow="Photo gallery" title={<>Our school, <em>through the years.</em></>} text="Browse the photos shared by the school community." /><PhotoGallery /></div></section>
  <section className="section gallery-video-section"><div className="container"><SectionHeading eyebrow="Moving moments" title={<>See school life <em>in motion.</em></>} text="Watch the school videos shared with us." /><VideoGallery /></div></section>
</SiteLayout>; }

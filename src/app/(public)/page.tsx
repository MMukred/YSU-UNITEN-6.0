import { HeroSection } from "@/components/home/hero-section";
import { EventsPreview } from "@/components/home/events-preview";
import { AnnouncementsPreview } from "@/components/home/announcements-preview";
import { LeadershipPreview } from "@/components/home/leadership-preview";
import { PartnersPreview } from "@/components/home/partners-preview";
import { StatsSection } from "@/components/home/stats-section";

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <EventsPreview />
            <AnnouncementsPreview />
            <LeadershipPreview />
            <PartnersPreview />
        </>
    );
}
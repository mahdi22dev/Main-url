import { Footer, BlocksSection, CustomDesignSection, FinalSection } from "@/al-yarmouk-offer/components/Sections";
import { Header, StickyBar } from "@/al-yarmouk-offer/components/Chrome";
import Hero from "@/al-yarmouk-offer/components/Hero";
import QuickNav from "@/al-yarmouk-offer/components/QuickNav";
import {
  BOUQUETS_SECTION,
  EVENTS_SECTION,
  VASES_SECTION,
} from "@/al-yarmouk-offer/data/landing";

export default function App() {
  return (
    <div dir="rtl" className="min-h-screen bg-pearl font-sans text-mocha">
      <Header />
      <main>
        <Hero />
        <QuickNav />
        <CustomDesignSection />
        <BlocksSection block={EVENTS_SECTION} />
        <BlocksSection block={BOUQUETS_SECTION} />
        <BlocksSection block={VASES_SECTION} />
        <FinalSection />
      </main>
      <Footer />
      <StickyBar />
    </div>
  );
}

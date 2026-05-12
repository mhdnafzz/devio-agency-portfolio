import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import WorkShowcase from "@/components/WorkShowcase";
import ProcessSection from "@/components/ProcessSection";
import ContactCTA from "@/components/ContactCTA";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-black overflow-hidden selection:bg-accent selection:text-white">
      <HeroSection />
      <TrustBar />
      <WorkShowcase />
      <ProcessSection />
      <ContactCTA />
      
      {/* Minimal Footer */}
      <footer className="py-8 border-t border-charcoal-900 text-center text-charcoal-500 text-sm">
        <p>© {new Date().getFullYear()} Devio Agency. All rights reserved.</p>
      </footer>
    </main>
  );
}

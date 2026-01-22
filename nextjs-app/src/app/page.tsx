import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { AppShowcase } from "@/components/app-showcase";
import { AICaddie } from "@/components/ai-caddie";
import { Community } from "@/components/community";
import { Achievements } from "@/components/achievements";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Features />
      <AppShowcase />
      <AICaddie />
      <Community />
      <Achievements />
      <Footer />
    </main>
  );
}

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollFx } from "@/components/scroll-fx";
import { Hero } from "@/features/hero/hero";
import { Services } from "@/features/services/services";
import { Storytelling } from "@/features/storytelling/storytelling";
import { Showcase } from "@/features/showcase/showcase";
import { Security } from "@/features/security/security";
import { FinalCTA } from "@/features/cta/final-cta";

export default function HomePage() {
  return (
    <>
      <ScrollFx />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Storytelling />
        <Showcase />
        <Security />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

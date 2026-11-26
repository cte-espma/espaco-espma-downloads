import { AndroidGuideSection } from "@/components/AndroidGuideSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MotionProvider } from "@/components/MotionProvider";
import { MultiplatformSection } from "@/components/MultiplatformSection";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="mx-auto flex min-h-screen w-full max-w-[1200px] flex-col gap-12 px-4 pb-10 pt-5 sm:gap-16 sm:px-6">
        <Header />

        <main className="flex flex-col gap-16 sm:gap-20" role="main">
          <HeroSection />
          <FeaturesSection />
          <MultiplatformSection />
          <AndroidGuideSection />
        </main>

        <Footer />
      </div>
    </MotionProvider>
  );
}

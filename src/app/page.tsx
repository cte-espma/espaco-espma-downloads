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
      <div className="flex min-h-screen flex-col">
        <Header />

        <main
          id="conteudo"
          className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-16 px-4 pb-16 pt-10 sm:gap-20 sm:px-6 sm:pb-20 sm:pt-14"
        >
          <HeroSection />
          <FeaturesSection />
          <div id="multiplataforma" className="scroll-mt-24">
            <MultiplatformSection />
          </div>
          <AndroidGuideSection />
        </main>

        <Footer />
      </div>
    </MotionProvider>
  );
}

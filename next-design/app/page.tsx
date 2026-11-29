import FaktaSection from "@/components/FaktaSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import KulinerSection from "@/components/KulinerSection";
import Navbar from "@/components/Navbar";
import Pembatas from "@/components/Pembatas";
import PersebaranSection from "@/components/PersebaranSection";
import ProsesSection from "@/components/ProsesSection";
import QuizSection from "@/components/QuizSection";
import TentangSection from "@/components/TentangSection";
import { DEFAULT_DATA } from "@/data/defaultData";

export default function HomePage() {
  const data = DEFAULT_DATA;
  return (
    <>
      <Navbar siteName={data.settings.siteName} />
      <main>
        <Hero settings={data.settings} /><Pembatas /><TentangSection cards={data.aboutCards} /><Pembatas />
        <ProsesSection steps={data.processingSteps} /><Pembatas />
        <KulinerSection foods={data.foods} regions={data.regions} foodOptions={data.foodOptions} /><Pembatas />
        <PersebaranSection regions={data.regions} /><Pembatas /><FaktaSection facts={data.facts} /><Pembatas />
        <QuizSection quizzes={data.quizzes} />
      </main>
      <Pembatas /><Footer settings={data.settings} />
    </>
  );
}

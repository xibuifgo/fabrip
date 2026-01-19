import { Navbar } from '@/app/components/Navbar';
import { Banner } from '@/app/components/Banner';
import { ThreeColumnSection } from '@/app/components/ThreeColumnSection';
import { AboutSection } from '@/app/components/AboutSection';
import { FindArtisanSection } from '@/app/components/FindArtisanSection';
import { FunFact } from '@/app/components/FunFact'
import { Footer } from '@/app/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Banner />
      <ThreeColumnSection />
      <AboutSection />
      <FindArtisanSection />
      <FunFact />
      <Footer />
    </div>
  );
}

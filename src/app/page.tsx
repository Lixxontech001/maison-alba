import { HeroSection } from '@/components/home/HeroSection';
import { TrustStrip } from '@/components/home/TrustStrip';
import { BestsellersSection } from '@/components/home/BestsellersSection';
import { SkinConcernGrid } from '@/components/home/SkinConcernGrid';
import { PhilosophySplit } from '@/components/home/PhilosophySplit';
import { CuratedSetsSection } from '@/components/home/CuratedSetsSection';
import { MaisonExperienceSection } from '@/components/home/MaisonExperienceSection';
import { ClientPromisesStrip } from '@/components/home/ClientPromisesStrip';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Skincare That Feels Like Luxury',
  description:
    'Proven skincare blended with Moroccan botanicals. Shop Vitamin C serums, gentle overnight retinal, ceramide creams, and home hammam gifts.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <BestsellersSection />
      <SkinConcernGrid />
      <PhilosophySplit />
      <CuratedSetsSection />
      <MaisonExperienceSection />
      <ClientPromisesStrip />
    </>
  );
}

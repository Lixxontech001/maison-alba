import { HeroSection } from '@/components/home/HeroSection';
import { TrustStrip } from '@/components/home/TrustStrip';
import { BestsellersSection } from '@/components/home/BestsellersSection';
import { SkinConcernGrid } from '@/components/home/SkinConcernGrid';
import { PhilosophySplit } from '@/components/home/PhilosophySplit';
import { CuratedSetsSection } from '@/components/home/CuratedSetsSection';
import { MaisonExperienceSection } from '@/components/home/MaisonExperienceSection';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Clinical Skincare, Elevated',
  description:
    'Proven active percentages paired with cold-pressed botanicals. Shop vitamin C, encapsulated retinaldehyde, ceramides, and modern hammam rituals.',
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
    </>
  );
}

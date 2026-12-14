import { HeroSection } from '@/components/home/HeroSection';
import { TrustStrip } from '@/components/home/TrustStrip';
import { BestsellersSection } from '@/components/home/BestsellersSection';
import { SkinConcernGrid } from '@/components/home/SkinConcernGrid';
import { PhilosophySplit } from '@/components/home/PhilosophySplit';
import { CuratedSetsSection } from '@/components/home/CuratedSetsSection';
import { PartnerBanner } from '@/components/home/PartnerBanner';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Clean Clinical Skincare & Botanical Rituals',
  description:
    'Dermatological precision meets apothecary botanical rituals. Explore stabilized vitamin C, encapsulated retinaldehyde, physiological ceramides, and Maghrebi hammam care.',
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
      <PartnerBanner />
    </>
  );
}

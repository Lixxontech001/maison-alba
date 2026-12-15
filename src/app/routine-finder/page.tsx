import { buildMetadata } from '@/lib/seo';
import { RoutineFinderClient } from '@/components/routine/RoutineFinderClient';

export const metadata = buildMetadata({
  title: 'Routine Finder',
  description:
    'Answer three questions about your skin type, goal, and climate to build a tailored three-step Maison Alba routine.',
  path: '/routine-finder',
});

export default function RoutineFinderPage() {
  return <RoutineFinderClient />;
}

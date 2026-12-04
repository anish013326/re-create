import { useEffect, useState } from 'react';
import PosterModal from '../components/common/PosterModal';
import HeroBanner from '../components/sections/HeroBanner';
import HighlightsCarousel from '../components/sections/HighlightsCarousel';
import ProposalsExplorer from '../components/sections/ProposalsExplorer';
import GroupCompaniesGrid from '../components/sections/GroupCompaniesGrid';
import BenefitsClubsSection from '../components/sections/BenefitsClubsSection';
import ContactAndMapSection from '../components/sections/ContactAndMapSection';

export default function HomePage() {
  const [activePoster, setActivePoster] = useState(null);

  useEffect(() => {
    document.title = 'Invest Kerala — $0.5 Trillion Navayuga Economy & Development Proposals';
  }, []);

  return (
    <main className="flex-1">
      <HeroBanner />
      <HighlightsCarousel />
      <ProposalsExplorer onOpenPoster={setActivePoster} />
      <GroupCompaniesGrid onOpenPoster={setActivePoster} />
      <BenefitsClubsSection onOpenPoster={setActivePoster} />
      <ContactAndMapSection />
      <PosterModal poster={activePoster} onClose={() => setActivePoster(null)} />
    </main>
  );
}

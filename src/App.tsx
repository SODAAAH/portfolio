import { useCallback, useEffect, useMemo, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { JmOsPalette } from './components/os/JmOsPalette';
import { ArchiveSection } from './components/sections/ArchiveSection';
import { ContactSection } from './components/sections/ContactSection';
import { CredentialsSection } from './components/sections/CredentialsSection';
import { HeroSection } from './components/sections/HeroSection';
import { JourneySection } from './components/sections/JourneySection';
import { ProfileSection } from './components/sections/ProfileSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { UniverseSection } from './components/sections/UniverseSection';
import { OS_MODULES } from './data/os';
import { EXPLORATION_ZONES } from './data/universe';
import { useActiveSection } from './hooks/useActiveSection';
import { useSystemReducedMotion } from './hooks/useReducedMotion';

export function App() {
  const systemReduced = useSystemReducedMotion();
  const [manualMotionOverride, setManualMotionOverride] = useState<boolean | null>(null);
  const [osOpen, setOsOpen] = useState(false);
  const [selectedZoneId, setSelectedZoneId] = useState(EXPLORATION_ZONES[0].id);
  const [highlightedProjectId, setHighlightedProjectId] = useState<string | null>(null);

  const motionReduced = manualMotionOverride ?? systemReduced;

  const sectionIds = useMemo(
    () => ['universe-hero', ...OS_MODULES.map((m) => m.sectionId)],
    []
  );
  const activeSection = useActiveSection(sectionIds);

  const scrollToId = useCallback(
    (elementId: string) => {
      const target = document.getElementById(elementId);
      if (target) {
        target.scrollIntoView({
          behavior: motionReduced ? 'auto' : 'smooth',
          block: 'start'
        });
      }
    },
    [motionReduced]
  );

  const handleSelectProject = useCallback(
    (projectId: string) => {
      setHighlightedProjectId(projectId);
      scrollToId(`project-${projectId}`);
    },
    [scrollToId]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#060913] text-[#E8EEF7]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#3B82F6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        motionReduced={motionReduced}
        onToggleMotion={() => setManualMotionOverride((prev) => !(prev ?? systemReduced))}
        onOpenOs={() => setOsOpen(true)}
        onNavigate={scrollToId}
      />

      <main id="main-content">
        <HeroSection
          motionReduced={motionReduced}
          onNavigateSection={scrollToId}
          onOpenOs={() => setOsOpen(true)}
        />
        <ProfileSection />
        <JourneySection />
        <UniverseSection
          selectedZoneId={selectedZoneId}
          onSelectZone={setSelectedZoneId}
          onSelectProject={handleSelectProject}
        />
        <ProjectsSection highlightedProjectId={highlightedProjectId} />
        <ArchiveSection highlightedProjectId={highlightedProjectId} />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer />

      <JmOsPalette
        isOpen={osOpen}
        onClose={() => setOsOpen(false)}
        onNavigateSection={scrollToId}
        onSelectProject={handleSelectProject}
        onSelectZone={setSelectedZoneId}
        motionReduced={motionReduced}
        onToggleMotion={() => setManualMotionOverride((prev) => !(prev ?? systemReduced))}
      />
    </div>
  );
}

export default App;

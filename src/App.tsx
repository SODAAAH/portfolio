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
import { SkillsSection } from './components/sections/SkillsSection';
import { UniverseSection } from './components/sections/UniverseSection';
import { NAV_SECTIONS } from './data/os';
import { EXPLORATION_ZONES } from './data/universe';
import { useActiveSection } from './hooks/useActiveSection';
import { usePlatformShortcut } from './hooks/usePlatformShortcut';
import { useSystemReducedMotion } from './hooks/useReducedMotion';

export function App() {
  const systemReduced = useSystemReducedMotion();
  const shortcut = usePlatformShortcut();
  const [manualMotionOverride, setManualMotionOverride] = useState<boolean | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedZoneId, setSelectedZoneId] = useState(EXPLORATION_ZONES[0].id);
  const [highlightedProjectId, setHighlightedProjectId] = useState<string | null>(null);

  const motionReduced = manualMotionOverride ?? systemReduced;

  const sectionIds = useMemo(
    () => ['hero', ...NAV_SECTIONS.map((s) => s.sectionId)],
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
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#171815]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-[#D96B27] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        motionReduced={motionReduced}
        shortcut={shortcut}
        onToggleMotion={() => setManualMotionOverride((prev) => !(prev ?? systemReduced))}
        onOpenPalette={() => setPaletteOpen(true)}
        onNavigate={scrollToId}
      />

      <main id="main-content">
        <HeroSection motionReduced={motionReduced} onNavigateSection={scrollToId} />
        <ProjectsSection highlightedProjectId={highlightedProjectId} />
        <ArchiveSection highlightedProjectId={highlightedProjectId} />
        <SkillsSection />
        <CredentialsSection />
        <ProfileSection />
        <JourneySection />
        <UniverseSection
          selectedZoneId={selectedZoneId}
          onSelectZone={setSelectedZoneId}
          onSelectProject={handleSelectProject}
        />
        <ContactSection />
      </main>

      <Footer />

      <JmOsPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigateSection={scrollToId}
        onSelectProject={handleSelectProject}
        onSelectZone={setSelectedZoneId}
        motionReduced={motionReduced}
        onToggleMotion={() => setManualMotionOverride((prev) => !(prev ?? systemReduced))}
        shortcut={shortcut}
      />
    </div>
  );
}

export default App;

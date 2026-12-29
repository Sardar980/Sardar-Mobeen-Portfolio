import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { BackToTop } from './components/BackToTop';
import { CertificateModal } from './components/CertificateModal';
import { CvModal } from './components/CvModal';
import { Navbar } from './components/Navbar';
import { NotFoundView } from './components/NotFoundView';
import { ProjectModal } from './components/ProjectModal';
import { ScrollProgress } from './components/ScrollProgress';
import type { CertificateItem } from './data/certificates';
import { PROFILE } from './data/profile';
import type { ProjectItem } from './data/projects';
import { usePdfAvailability } from './hooks/useAssetAvailability';
import { useGitHubData } from './hooks/useGitHubData';
import { useTheme } from './hooks/useTheme';
import { AboutSection } from './sections/AboutSection';
import { ArticlesSection } from './sections/ArticlesSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ContactSection } from './sections/ContactSection';
import { CreativeWorksSection } from './sections/CreativeWorksSection';
import { EducationSection } from './sections/EducationSection';
import { EuropassCvSection } from './sections/EuropassCvSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { FooterSection } from './sections/FooterSection';
import { GitHubLinkedInSection } from './sections/GitHubLinkedInSection';
import { HeroSection } from './sections/HeroSection';
import { LiveAppsSection } from './sections/LiveAppsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { resolveAssetUrl } from './utils/assets';

const SECTION_IDS = [
  'top',
  'about',
  'skills',
  'education',
  'experience',
  'projects',
  'live-apps',
  'android-apks',
  'certifications',
  'posters',
  'articles',
  'cv',
  'github',
  'contact',
];

function isUnknownHash(hash: string): boolean {
  if (!hash || hash === '#' || hash === '#/') return false;
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0];
  return cleaned.length > 0 && !SECTION_IDS.includes(cleaned);
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const github = useGitHubData();
  const cvStatus = usePdfAvailability(PROFILE.cvPath);

  const [activeSection, setActiveSection] = useState<string>('top');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [isNotFound, setIsNotFound] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isUnknownHash(window.location.hash) : false
  );

  useEffect(() => {
    const onHashChange = () => setIsNotFound(isUnknownHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (isNotFound) return;
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [isNotFound]);

  const handleCvAction = (mode: 'view' | 'download') => {
    if (cvStatus === 'available') {
      const url = resolveAssetUrl(PROFILE.cvPath);
      if (mode === 'view') {
        window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = PROFILE.cvDownloadName;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
      }
      return;
    }
    setCvModalOpen(true);
  };

  const handleReturnHome = () => {
    window.history.replaceState(null, '', '#top');
    setIsNotFound(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <AmbientBackground theme={theme} />
        <ScrollProgress />
        <Navbar theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />

        {isNotFound ? (
          <NotFoundView onReturnHome={handleReturnHome} />
        ) : (
          <main>
            <HeroSection
              cvStatus={cvStatus}
              onCvAction={handleCvAction}
              publicRepoCount={github.user.public_repos}
            />
            <div className="section-divider" />
            <AboutSection />
            <div className="section-divider" />
            <SkillsSection />
            <div className="section-divider" />
            <EducationSection />
            <div className="section-divider" />
            <ExperienceSection />
            <div className="section-divider" />
            <ProjectsSection onSelectProject={setSelectedProject} />
            <div className="section-divider" />
            <LiveAppsSection onSelectProject={setSelectedProject} />
            <div className="section-divider" />
            <CertificationsSection onSelectCertificate={setSelectedCertificate} />
            <div className="section-divider" />
            <CreativeWorksSection />
            <div className="section-divider" />
            <ArticlesSection />
            <EuropassCvSection
              cvStatus={cvStatus}
              onCvAction={handleCvAction}
              onOpenPreview={() => setCvModalOpen(true)}
            />
            <div className="section-divider" />
            <GitHubLinkedInSection
              user={github.user}
              repos={github.repos}
              loading={github.loading}
              source={github.source}
              error={github.error}
            />
            <div className="section-divider" />
            <ContactSection />
          </main>
        )}

        <FooterSection />
        <BackToTop />

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
        <CvModal open={cvModalOpen} cvStatus={cvStatus} onClose={() => setCvModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;

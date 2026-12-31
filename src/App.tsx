import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { AmbientBackground } from './components/AmbientBackground';
import { BackToTop } from './components/BackToTop';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CertificateModal } from './components/CertificateModal';
import { CvModal } from './components/CvModal';
import { Navbar } from './components/Navbar';
import { NotFoundView } from './components/NotFoundView';
import { ProjectModal } from './components/ProjectModal';
import { ScrollProgress } from './components/ScrollProgress';
import {
  CASE_STUDIES,
  getCaseStudyByProjectId,
  type CaseStudyDocument,
} from './data/caseStudies';
import type { CertificateItem } from './data/certificates';
import { PROFILE } from './data/profile';
import type { ProjectItem } from './data/projects';
import { usePdfAvailability } from './hooks/useAssetAvailability';
import { useGitHubData } from './hooks/useGitHubData';
import { useTheme } from './hooks/useTheme';
import { AboutSection } from './sections/AboutSection';
import { AndroidApksSection } from './sections/AndroidApksSection';
import { ArticlesSection } from './sections/ArticlesSection';
import { CaseStudiesSection } from './sections/CaseStudiesSection';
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
  'education',
  'experience',
  'skills',
  'projects',
  'live-apps',
  'case-studies',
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
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudyDocument | null>(null);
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

  const handleOpenCaseStudyById = (projectId: string) => {
    const found = getCaseStudyByProjectId(projectId);
    if (found) setSelectedCaseStudy(found);
  };

  const handleNavigateCaseStudy = (direction: 'prev' | 'next') => {
    if (!selectedCaseStudy) return;
    const idx = CASE_STUDIES.findIndex((c) => c.projectId === selectedCaseStudy.projectId);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % CASE_STUDIES.length
        : (idx - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
    setSelectedCaseStudy(CASE_STUDIES[nextIdx]);
  };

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
            <EducationSection />
            <div className="section-divider" />
            <ExperienceSection />
            <div className="section-divider" />
            <SkillsSection />
            <div className="section-divider" />
            <ProjectsSection
              onSelectProject={setSelectedProject}
              onOpenCaseStudy={handleOpenCaseStudyById}
            />
            <div className="section-divider" />
            <LiveAppsSection
              onSelectProject={setSelectedProject}
              onOpenCaseStudy={handleOpenCaseStudyById}
            />
            <div className="section-divider" />
            <CaseStudiesSection onSelectCaseStudy={setSelectedCaseStudy} />
            <div className="section-divider" />
            <AndroidApksSection
              onOpenCaseStudy={handleOpenCaseStudyById}
              onSelectProject={setSelectedProject}
            />
            <div className="section-divider" />
            <CertificationsSection onSelectCertificate={setSelectedCertificate} />
            <div className="section-divider" />
            <CreativeWorksSection />
            <div className="section-divider" />
            <ArticlesSection />
            <div className="section-divider" />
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

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenCaseStudy={handleOpenCaseStudyById}
        />
        <CaseStudyModal
          caseStudy={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
          onNavigate={handleNavigateCaseStudy}
        />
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

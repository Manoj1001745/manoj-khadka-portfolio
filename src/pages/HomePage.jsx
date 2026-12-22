import { HeroSection } from '../components/sections/HeroSection'
import { AboutSection } from '../components/sections/AboutSection'
import { SkillsSection } from '../components/sections/SkillsSection'
import { ServicesSection } from '../components/sections/ServicesSection'
import { ContactSection } from '../components/sections/ContactSection'
import { ProjectsSection } from '../components/projects/ProjectsSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ServicesSection />
      <ProjectsSection />
      <ContactSection />
    </>
  )
}

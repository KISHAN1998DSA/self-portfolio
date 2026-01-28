import { PortfolioData } from "@/lib/types";
import portfolioData from "@/data/portfolio.json";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  const data = portfolioData as PortfolioData;

  return (
    <main className="min-h-screen bg-white">
      <Navbar name={data.personal.name} />
      <Hero
        data={data.sections.hero}
        name={data.personal.name}
        prefix={data.labels.heroPrefix}
      />
      <About
        data={data.sections.about}
        badgeText={data.labels.experienceBadge}
      />
      <Skills
        data={data.sections.skills}
      />
      <Projects
        data={data.sections.projects}
        linkText={data.labels.projectLinkText}
      />
      <Experience
        data={data.sections.experience}
      />
      <Contact
        data={data.sections.contact}
        social={data.personal.social}
        copyright={data.labels.footerCopyright}
        motto={data.labels.footerMotto}
      />
    </main>
  );
}

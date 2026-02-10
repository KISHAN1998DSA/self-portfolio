export interface Social {
    platform: string;
    url: string;
    icon: string;
}

export interface SkillCategory {
    name: string;
    color?: string;
    items: { name: string; level: number }[];
}

export interface Project {
    title: string;
    description: string;
    technologies: string[];
    link: string;
    image: string;
}

export interface ExperienceItem {
    company: string;
    role: string;
    duration: string;
    description: string;
    achievements?: string[];
}

export interface Labels {
    heroPrefix: string;
    experienceBadge: string;
    projectLinkText: string;
    footerCopyright: string;
    footerMotto: string;
}

export interface PortfolioData {
    personal: {
        name: string;
        role: string;
        email: string;
        location: string;
        bio: string;
        social: Social[];
    };
    labels: Labels;
    sections: {
        hero: {
            title: string;
            subtitle: string;
            cta: string;
        };
        about: {
            title: string;
            heading: string;
            content: string;
            stats: { label: string; value: string; icon: string }[];
            services: { title: string; description: string; icon: string }[];
        };
        skills: {
            title: string;
            subtitle?: string;
            categories: SkillCategory[];
        };
        projects: {
            title: string;
            items: Project[];
        };
        experience: {
            title: string;
            subtitle?: string;
            items: ExperienceItem[];
        };
        contact: {
            title: string;
            message: string;
            email: string;
        };
    };
}

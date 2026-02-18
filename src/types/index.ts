export interface PersonalInfo {
    name: string;
    title: string;
    summary: string;
    email: string;
    links: {
        linkedin: string;
        github: string;
    };
}

export interface SkillCategory {
    category: string;
    items: string[];
}

export interface ExperienceItem {
    company: string;
    role: string;
    duration: string;
    description: string;
}

export interface ProjectItem {
    title: string;
    description: string;
    technologies: string[];
    link: string;
}

export interface EducationItem {
    institution: string;
    degree: string;
    year: string;
}

export interface CVData {
    personalInfo: PersonalInfo;
    skills: SkillCategory[];
    experience: ExperienceItem[];
    projects: ProjectItem[];
    education: EducationItem[];
}

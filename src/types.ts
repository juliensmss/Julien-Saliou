export interface SubProject {
  number: number;
  tag: string;
  title: string;
  duration: string;
  environment: string;
  location: string;
  context: string;
  methodology: string[];
  results: {
    kpis: string[];
    details: string[];
  };
}

export interface Project {
  id: string;
  title: string;
  client: string;
  duration: string;
  location: string;
  category: "all" | "digital" | "energy" | "lean" | "critical" | "ia" | string;
  image: string;
  detailImage?: string;
  detailImageCaption?: string;
  summary: string;
  presentation: string;
  methodology: string[];
  results: {
    kpis: string[];
    details: string[];
  };
  resultDetailImage?: {
    afterIndex: number;
    src: string;
    alt?: string;
  };
  subProjectsIntro?: string;
  subProjects?: SubProject[];
}

export interface Experience {
  period: string;
  title: string;
  organization: string;
  location: string;
  details: string[];
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export interface Certification {
  year: string;
  title: string;
  organization: string;
  description: string;
}

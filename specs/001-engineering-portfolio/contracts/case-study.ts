/**
 * Contract: Case Studies Schema (Astro Content Collections)
 * Target: src/content/config.ts & src/components/CaseStudyCard.astro
 */

export interface ArchitectureHighlight {
  title: string;
  description: string;
}

export interface ProductionMetric {
  label: string;
  value: string;
  context?: string;
}

export interface CaseStudyFrontmatter {
  title: string;
  moduleId: string;
  service: string;
  statusBadge: string;
  featuredOrder: number;
  coreTech: string[];
  summary: string;
  highlights: ArchitectureHighlight[];
  metrics: ProductionMetric[];
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface CaseStudyCardProps {
  caseStudy: {
    slug: string;
    data: CaseStudyFrontmatter;
    body: string;
  };
}

/**
 * Contract: Technical Skills Matrix & Credentials
 * Target: src/components/SkillsMatrix.astro
 */

export interface SkillCategoryGroup {
  readonly id: string;
  readonly categoryName: string;
  readonly icon: string;
  readonly skills: readonly string[];
}

export interface AcademicCredential {
  readonly degree: string;
  readonly institution: string;
  readonly location: string;
  readonly focusAreas: readonly string[];
}

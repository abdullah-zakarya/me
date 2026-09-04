/**
 * Contract: SkillsCircuitBoard Component Interface
 * Location: specs/002-visual-cyber-schematic/contracts/skills-circuit-board.ts
 */

export interface SkillNodeContract {
  id: string;
  name: string;
  tier: 1 | 2 | 3 | 4;
  icon: string;
  proficiency: number; // 0-100
  category: string;
  relatedSkillIds: string[];
  linkedCaseStudyIds: string[];
  linkedSimulatorId?: string;
}

export interface SkillsCircuitBoardProps {
  skills: SkillNodeContract[];
  initialActiveSkillId?: string;
  className?: string;
}

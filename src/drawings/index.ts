import type { Drawing } from '../sketch/types';
import { processAgentsUnderGates } from './process-agents-under-gates';
import { projectList } from '../projects';

export const processDrawing = processAgentsUnderGates;

/** Every drawing on the site: each project's drawings, then how I work. */
export const allDrawings: Drawing[] = [...projectList.flatMap((p) => p.drawings), processDrawing];

/** The skills a drawing proves, in the order its parts first use them. */
export function skillsOf(d: Drawing): string[] {
  return [...new Set(d.nodes.flatMap((n) => n.skills))];
}

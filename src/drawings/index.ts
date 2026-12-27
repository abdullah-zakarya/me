import type { Drawing } from '../sketch/types';
import { hijabTelegramToProduct } from './hijab-telegram-to-product';
import { institutePaymentOutbox } from './institute-payment-outbox';
import { sabburaRecordingToSummary } from './sabbura-recording-to-summary';
import { afaaqTenantIsolation } from './afaaq-tenant-isolation';
import { processAgentsUnderGates } from './process-agents-under-gates';

/** The four main drawings on the home page, in the order they appear. */
export const workDrawings: Drawing[] = [
  hijabTelegramToProduct,
  institutePaymentOutbox,
  sabburaRecordingToSummary,
  afaaqTenantIsolation,
];

export const processDrawing = processAgentsUnderGates;

export const allDrawings: Drawing[] = [...workDrawings, processDrawing];

/** The skills a drawing proves, in the order its parts first use them. */
export function skillsOf(d: Drawing): string[] {
  return [...new Set(d.nodes.flatMap((n) => n.skills))];
}

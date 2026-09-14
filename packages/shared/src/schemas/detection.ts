/**
 * Core detection result schema
 * All detections must conform to this structure
 */
import { z } from 'zod';

export const EvidenceSchema = z.object({
  visual: z.array(z.string()).describe('Visual indicators (e.g., bounding box descriptions)'),
  dom: z.array(z.string()).describe('DOM-based evidence (e.g., element attributes)'),
  text: z.array(z.string()).describe('Textual evidence (e.g., quoted content)')
});

export const DetectionSchema = z.object({
  id: z.string().uuid().describe('Unique detection identifier'),
  pattern_name: z.string().describe('Name of the dark pattern detected'),
  severity: z.enum(['low', 'medium', 'high', 'critical']).describe('Severity level'),
  confidence: z.number().min(0).max(1).describe('Confidence score (0-1)'),
  evidence: EvidenceSchema.describe('Supporting evidence for the detection'),
  reasoning: z.string().describe('Explanation of why this was flagged'),
  recommendation: z.string().describe('Suggested remediation'),
  source_locations: z.array(z.object({
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number()
  })).describe('Bounding box coordinates'),
  metadata: z.object({
    model_version: z.string().optional(),
    prompt_version: z.string().optional(),
    inference_time_ms: z.number().optional(),
    timestamp: z.string().datetime()
  }).optional()
});

export type Detection = z.infer<typeof DetectionSchema>;
export type Evidence = z.infer<typeof EvidenceSchema>;

export const SeverityLevels = ['low', 'medium', 'high', 'critical'] as const;
export type SeverityLevel = typeof SeverityLevels[number];

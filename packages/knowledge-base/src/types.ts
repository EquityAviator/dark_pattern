/**
 * Dark Pattern Knowledge Base Types
 */

export interface DarkPatternDefinition {
  id: string;
  name: string;
  category: string;
  definition: string;
  psychological_mechanism: string;
  
  // Detection indicators
  visual_indicators: string[];
  dom_indicators: string[];
  text_indicators: string[];
  
  // Detection rules
  detection_rules: DetectionRule[];
  
  // Examples
  examples: PatternExample[];
  counter_examples: string[];
  
  // Severity and confidence
  default_severity: SeverityLevel;
  confidence_rules: ConfidenceRule[];
  
  // Explanation templates
  expected_explanation_template: string;
  recommendation_template: string;
  
  // Edge cases
  possible_false_positives: string[];
  possible_false_negatives: string[];
}

export interface DetectionRule {
  id: string;
  type: 'visual' | 'dom' | 'text' | 'behavior';
  condition: string;
  weight: number;
}

export interface PatternExample {
  description: string;
  screenshot_path?: string;
  html_snippet?: string;
  explanation: string;
}

export interface ConfidenceRule {
  condition: string;
  adjustment: number; // -1 to 1
}

export type SeverityLevel = 'low' | 'medium' | 'high' | 'critical';

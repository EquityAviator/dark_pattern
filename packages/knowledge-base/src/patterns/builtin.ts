import type { DarkPatternDefinition } from '../types';

/**
 * Structured Knowledge Base for Dark Patterns
 * 
 * This knowledge base is decoupled from prompts and used for:
 * - Rule-based pre-filtering
 * - AI context injection (RAG)
 * - Verification of AI outputs
 * - Explainability and education
 */

export const DARK_PATTERNS: Record<string, DarkPatternDefinition> = {
  'scarcity-popularity': {
    id: 'scarcity-popularity',
    name: 'Scarcity & Popularity',
    category: 'Manipulative Urgency',
    definition: 'Creating artificial scarcity or popularity to pressure users into quick decisions.',
    psychological_mechanism: 'Fear of Missing Out (FOMO) and social proof bias',
    
    visual_indicators: [
      'Countdown timers',
      '"Only X left!" messages',
      'Stock level indicators',
      'Recent purchase notifications',
      'Visitor count displays'
    ],
    
    dom_indicators: [
      'Elements with class names containing "urgent", "limited", "hurry"',
      'Dynamic stock counters',
      'Timed session elements'
    ],
    
    text_indicators: [
      /only \d+ left/i,
      /selling fast/i,
      /\d+ people? viewing this/i,
      /last chance/i,
      /ends in/i,
      /limited stock/i
    ],
    
    detection_rules: [
      { id: 'r1', type: 'text', condition: 'Contains urgency language', weight: 0.4 },
      { id: 'r2', type: 'visual', condition: 'Shows countdown timer', weight: 0.3 },
      { id: 'r3', type: 'dom', condition: 'Has dynamic stock counter', weight: 0.3 }
    ],
    
    examples: [
      {
        description: 'E-commerce product page showing "Only 2 items left in stock"',
        html_snippet: '<div class="stock-warning">Only 2 items left in stock!</div>',
        explanation: 'Creates artificial scarcity to pressure immediate purchase'
      }
    ],
    
    counter_examples: [
      'Genuine low stock warnings based on actual inventory',
      'Time-limited sales with clear start/end dates'
    ],
    
    default_severity: 'medium',
    
    confidence_rules: [
      { condition: 'Multiple urgency indicators present', adjustment: 0.2 },
      { condition: 'No actual inventory data source', adjustment: 0.15 },
      { condition: 'Timer resets on page reload', adjustment: 0.25 }
    ],
    
    expected_explanation_template: 'This element uses {indicator} to create artificial urgency, pressuring users to make quick decisions without careful consideration.',
    recommendation_template: 'Remove or modify the urgency indicator. If scarcity is genuine, provide verifiable inventory data.',
    
    possible_false_positives: [
      'Genuine limited edition products',
      'Real-time inventory systems with accurate data'
    ],
    
    possible_false_negatives: [
      'Scarcity implied through imagery rather than text',
      'Urgency communicated via color psychology alone'
    ]
  },
  
  'fomo-urgency': {
    id: 'fomo-urgency',
    name: 'FOMO / Urgency',
    category: 'Manipulative Urgency',
    definition: 'Using time pressure or fear of missing out to rush user decisions.',
    psychological_mechanism: 'Loss aversion and anxiety about missing opportunities',
    
    visual_indicators: [
      'Countdown clocks',
      'Flash sale banners',
      'Expiring offer notifications',
      'Limited-time badges'
    ],
    
    dom_indicators: [
      'JavaScript timers',
      'Auto-refreshing countdown elements',
      'Session-based expiration warnings'
    ],
    
    text_indicators: [
      /sale ends in/i,
      /offer expires/i,
      /limited time only/i,
      /act now/i,
      /don.t miss out/i,
      /today only/i
    ],
    
    detection_rules: [
      { id: 'r1', type: 'text', condition: 'Contains time-pressure language', weight: 0.5 },
      { id: 'r2', type: 'visual', condition: 'Displays countdown timer', weight: 0.3 },
      { id: 'r3', type: 'dom', condition: 'Has auto-refresh timer', weight: 0.2 }
    ],
    
    examples: [
      {
        description: 'Checkout page showing "Offer expires in 05:00"',
        html_snippet: '<div class="timer">Offer expires in <span id="countdown">05:00</span></div>',
        explanation: 'Pressures users to complete purchase without reviewing order'
      }
    ],
    
    counter_examples: [
      'Legitimate flash sales with fixed end times',
      'Event registration with real deadlines'
    ],
    
    default_severity: 'high',
    
    confidence_rules: [
      { condition: 'Timer duration < 15 minutes', adjustment: 0.2 },
      { condition: 'Timer appears multiple times', adjustment: 0.15 }
    ],
    
    expected_explanation_template: 'This uses time pressure ({indicator}) to prevent careful decision-making and exploit loss aversion.',
    recommendation_template: 'Extend offer duration or remove artificial time limits. Allow users to complete purchases at their own pace.',
    
    possible_false_positives: [
      'Genuine event deadlines',
      'Legal compliance time limits'
    ],
    
    possible_false_negatives: [
      'Implicit urgency through design patterns',
      'Urgency communicated by customer service chatbots'
    ]
  },
  
  'false-hierarchy': {
    id: 'false-hierarchy',
    name: 'False Hierarchy',
    category: 'Interface Manipulation',
    definition: 'Manipulating visual hierarchy to make certain options more prominent than others, often hiding less favorable choices.',
    psychological_mechanism: 'Default bias and visual attention manipulation',
    
    visual_indicators: [
      'Pre-selected radio buttons/checkboxes',
      'Prominent "recommended" badges',
      'Grayed-out or hidden alternatives',
      'Size/color manipulation favoring one option'
    ],
    
    dom_indicators: [
      'Input elements with "checked" attribute',
      'Hidden input fields',
      'Disabled alternative options'
    ],
    
    text_indicators: [
      /recommended/i,
      /best value/i,
      /most popular/i,
      /default/i
    ],
    
    detection_rules: [
      { id: 'r1', type: 'dom', condition: 'Has pre-selected option', weight: 0.4 },
      { id: 'r2', type: 'visual', condition: 'Visual emphasis on one option', weight: 0.3 },
      { id: 'r3', type: 'text', condition: 'Uses persuasive labeling', weight: 0.3 }
    ],
    
    examples: [
      {
        description: 'Subscription form with "Premium" plan pre-selected and highlighted',
        html_snippet: '<input type="radio" name="plan" value="premium" checked><label>Premium (Recommended)</label>',
        explanation: 'Steers users toward higher-priced option through default selection'
      }
    ],
    
    counter_examples: [
      'Genuinely recommended options based on user history',
      'Clear comparison tables with equal visual weight'
    ],
    
    default_severity: 'medium',
    
    confidence_rules: [
      { condition: 'Pre-selected option is most expensive', adjustment: 0.25 },
      { condition: 'Alternatives visually diminished', adjustment: 0.2 }
    ],
    
    expected_explanation_template: 'The interface manipulates visual hierarchy by {indicator}, steering users toward a specific choice.',
    recommendation_template: 'Present all options with equal visual weight. Do not pre-select paid upgrades.',
    
    possible_false_positives: [
      'Accessibility-focused default selections',
      'User-preference-based recommendations'
    ],
    
    possible_false_negatives: [
      'Subtle color/size differences',
      'Position-based manipulation (above the fold)'
    ]
  },
  
  'interface-interference': {
    id: 'interface-interference',
    name: 'Interface Interference',
    category: 'Obstruction',
    definition: 'Designing interfaces to make certain actions difficult or confusing, such as canceling subscriptions or finding privacy settings.',
    psychological_mechanism: 'Friction and effort avoidance',
    
    visual_indicators: [
      'Hard-to-find close/cancel buttons',
      'Multiple steps to cancel vs. one-click signup',
      'Confusing navigation paths',
      'Disabled or grayed-out options'
    ],
    
    dom_indicators: [
      'Nested menus for cancellation',
      'Missing direct links to settings',
      'Excessive form steps'
    ],
    
    text_indicators: [
      /are you sure\?/i,
      /you will lose/i,
      /cancel subscription/i,
      /no thanks/i
    ],
    
    detection_rules: [
      { id: 'r1', type: 'dom', condition: 'Cancellation requires >2 clicks', weight: 0.4 },
      { id: 'r2', type: 'visual', condition: 'Cancel button visually minimized', weight: 0.3 },
      { id: 'r3', type: 'text', condition: 'Uses guilt-tripping language', weight: 0.3 }
    ],
    
    examples: [
      {
        description: 'Cancel button hidden in Account > Settings > Subscription > Manage > Cancel',
        html_snippet: '<a href="/account/settings/subscription/manage">Manage Subscription</a>',
        explanation: 'Creates friction to prevent cancellation through complex navigation'
      }
    ],
    
    counter_examples: [
      'Security confirmations for destructive actions',
      'Multi-step processes for legal compliance'
    ],
    
    default_severity: 'high',
    
    confidence_rules: [
      { condition: 'Signup is 1-click but cancel is multi-step', adjustment: 0.3 },
      { condition: 'Confirmation dialogs use emotional language', adjustment: 0.2 }
    ],
    
    expected_explanation_template: 'The interface creates unnecessary friction for {action} by {indicator}, discouraging users from completing the action.',
    recommendation_template: 'Simplify cancellation/disabling processes to match the ease of signup/enrollment.',
    
    possible_false_positives: [
      'Legitimate security confirmations',
      'Compliance-required verification steps'
    ],
    
    possible_false_negatives: [
      'Dark patterns in mobile apps vs. web',
      'Phone-only cancellation options'
    ]
  },
  
  'confirmshaming': {
    id: 'confirmshaming',
    name: 'Confirmshaming',
    category: 'Emotional Manipulation',
    definition: 'Using emotionally-charged language to shame or guilt users into making certain choices, especially when declining options.',
    psychological_mechanism: 'Social pressure and guilt induction',
    
    visual_indicators: [
      'Emotionally-loaded decline buttons',
      'Shaming language in opt-out options',
      'Sad faces or negative imagery on decline'
    ],
    
    dom_indicators: [
      'Asymmetric button styling',
      'Decline button with negative connotations'
    ],
    
    text_indicators: [
      /no thanks, i hate savings/i,
      /i don.t care about/i,
      /no, i'm not interested in/i,
      /skip this amazing offer/i,
      /i prefer paying full price/i
    ],
    
    detection_rules: [
      { id: 'r1', type: 'text', condition: 'Decline option uses shaming language', weight: 0.6 },
      { id: 'r2', type: 'visual', condition: 'Asymmetric button design', weight: 0.2 },
      { id: 'r3', type: 'text', condition: 'Uses self-deprecating phrasing', weight: 0.2 }
    ],
    
    examples: [
      {
        description: 'Newsletter popup with decline button saying "No thanks, I hate saving money"',
        html_snippet: '<button class="decline">No thanks, I hate saving money</button>',
        explanation: 'Makes users feel foolish for declining by putting self-insulting words in their mouth'
      }
    ],
    
    counter_examples: [
      'Neutral decline options ("No, thank you")',
      'Clear value propositions without shaming'
    ],
    
    default_severity: 'medium',
    
    confidence_rules: [
      { condition: 'Decline text is significantly longer than accept', adjustment: 0.2 },
      { condition: 'Uses first-person self-insult', adjustment: 0.3 }
    ],
    
    expected_explanation_template: 'The interface uses emotionally manipulative language ("{indicator}") to shame users who decline, exploiting social pressure.',
    recommendation_template: 'Use neutral, respectful language for all options. Avoid putting self-insulting words in users\' mouths.',
    
    possible_false_positives: [
      'Humorous copy that doesn\'t shame',
      'Cultural differences in expression'
    ],
    
    possible_false_negatives: [
      'Visual shaming without text (sad emojis)',
      'Tone-based shaming in voice interfaces'
    ]
  }
};

export function getPatternById(id: string): DarkPatternDefinition | undefined {
  return DARK_PATTERNS[id];
}

export function getAllPatterns(): DarkPatternDefinition[] {
  return Object.values(DARK_PATTERNS);
}

export function searchPatterns(query: string): DarkPatternDefinition[] {
  const lowerQuery = query.toLowerCase();
  return getAllPatterns().filter(pattern =>
    pattern.name.toLowerCase().includes(lowerQuery) ||
    pattern.category.toLowerCase().includes(lowerQuery) ||
    pattern.definition.toLowerCase().includes(lowerQuery)
  );
}

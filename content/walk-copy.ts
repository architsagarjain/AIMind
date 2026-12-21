/**
 * The words on the walk's text panels: short, plain lines written for the
 * hallway, one thought per line. Facts come from content/archit-context.md
 * (via profile, resume and services); this file only says them briefly.
 * Edit freely: the panels (walk-sections.tsx) read everything from here.
 */

export const walkCopy = {
  home: {
    lines: ['Big-4 consultant turned founding-team operator.', '₹6+ Cr saved for clients at PwC India.', 'ZenCabs to a ₹4 Cr run-rate in six months.'],
  },
  proof: {
    lines: ["I've sat on both sides of the table.", 'As a consultant, I find the problem and get the CXOs to agree.', 'As an operator, I own the fix until the number moves.'],
  },
  journey: {
    now: 'Now',
    before: 'Before',
  },
  writing: {
    /** How many articles the panel lists (the newest first). */
    count: 4,
  },
  hire: {
    fullTime: 'Full-time',
    consulting: 'Consulting',
  },
  office: {
    line: "Don't read my portfolio. Talk to it.",
  },
} as const;

/**
 * Each article as the hallway shows it: a sharp one-line heading and a note
 * of about two lines. Articles not listed here fall back to their own title
 * and excerpt.
 */
export const articleCards: Record<string, { line: string; note: string }> = {
  'ai-personal-agents-trust': {
    line: 'Cute face, master keys',
    note: 'AI agents cut my admin by 40%. Before they get your inbox and payments, ask four questions.',
  },
  'push-and-absorb-framework': {
    line: 'Push and Absorb',
    note: 'One method for the changes you start, and a mirrored one for the changes that arrive.',
  },
  'upi-payments-india-economics': {
    line: 'Who makes money from UPI?',
    note: '₹300 lakh crore moved in 2025, at about ₹1,300 a payment. Who actually earns from it.',
  },
  'india-logistics-cost-gdp': {
    line: 'Logistics is 7.97% of GDP, not 14%',
    note: 'What the new DPIIT-NCAER number hides, and where the opportunity sits.',
  },
  'global-capability-centres-india': {
    line: 'GCCs now run strategy in India',
    note: '2,100+ centres and 2.36 million people, moving from back office to strategy and AI.',
  },
  'bike-taxis-india-regulation': {
    line: 'Bike taxis and regulatory risk',
    note: "Karnataka's 2025 ban, lifted by its High Court in 2026, and what it says about mobility.",
  },
  'ev-charging-infrastructure-india': {
    line: "EV chargers: where beats how many",
    note: 'About 29,300 public stations in 2025. For fleets, location and use matter more than the count.',
  },
  'byjus-lessons-for-investors': {
    line: "What Byju's teaches investors",
    note: 'From a $22 billion valuation to about $225 million, read through a diligence checklist.',
  },
  'investment-memo-blinkit-public-data': {
    line: 'An investment memo on Blinkit',
    note: "Only public numbers: the unit economics, what has to be true, and when I'd walk away.",
  },
};

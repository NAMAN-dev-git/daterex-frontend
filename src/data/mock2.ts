// Extra mock data for Milestone 3 pages (Forecast, Library, Integrations,
// Account). Kept isolated so mock.ts stays focused on Dashboard/Analytics.

// ------- FORECAST -------
export interface ForecastPoint {
  month: string;
  actual: number | null;
  forecast: number | null;
  lower: number | null;
  upper: number | null;
}

export const forecastSeries: ForecastPoint[] = [
  { month: 'Jan', actual: 240, forecast: null, lower: null, upper: null },
  { month: 'Feb', actual: 296, forecast: null, lower: null, upper: null },
  { month: 'Mar', actual: 274, forecast: null, lower: null, upper: null },
  { month: 'Apr', actual: 342, forecast: null, lower: null, upper: null },
  { month: 'May', actual: 388, forecast: null, lower: null, upper: null },
  { month: 'Jun', actual: 412, forecast: null, lower: null, upper: null },
  { month: 'Jul', actual: 388, forecast: null, lower: null, upper: null },
  { month: 'Aug', actual: 456, forecast: 456, lower: 456, upper: 456 },
  { month: 'Sep', actual: null, forecast: 502, lower: 468, upper: 538 },
  { month: 'Oct', actual: null, forecast: 548, lower: 496, upper: 604 },
  { month: 'Nov', actual: null, forecast: 588, lower: 522, upper: 654 },
  { month: 'Dec', actual: null, forecast: 634, lower: 552, upper: 720 },
  { month: 'Jan+1', actual: null, forecast: 672, lower: 578, upper: 768 },
  { month: 'Feb+1', actual: null, forecast: 704, lower: 592, upper: 810 },
];

export interface Scenario {
  id: string;
  name: string;
  description: string;
  color: string;
  drivers: { label: string; value: number; unit: string; min: number; max: number; step: number }[];
  outcome: string;
  outcomeDelta: string;
  confidence: number;
}

export const scenarios: Scenario[] = [
  {
    id: 'base',
    name: 'Base case',
    description: 'Current growth trajectory, no interventions.',
    color: '#0F172A',
    drivers: [
      { label: 'Sales headcount', value: 24, unit: 'reps', min: 12, max: 40, step: 1 },
      { label: 'Marketing spend', value: 180, unit: '$k / mo', min: 80, max: 320, step: 10 },
      { label: 'Avg deal size', value: 42, unit: '$k', min: 20, max: 80, step: 1 },
      { label: 'Win rate', value: 32, unit: '%', min: 12, max: 55, step: 1 },
    ],
    outcome: '$4.28M',
    outcomeDelta: '+12.4% YoY',
    confidence: 96,
  },
  {
    id: 'bull',
    name: 'Bullish · West expansion',
    description: 'Shift 3 SDRs into Enterprise West motion, +15% marketing spend.',
    color: '#2563EB',
    drivers: [
      { label: 'Sales headcount', value: 27, unit: 'reps', min: 12, max: 40, step: 1 },
      { label: 'Marketing spend', value: 208, unit: '$k / mo', min: 80, max: 320, step: 10 },
      { label: 'Avg deal size', value: 46, unit: '$k', min: 20, max: 80, step: 1 },
      { label: 'Win rate', value: 36, unit: '%', min: 12, max: 55, step: 1 },
    ],
    outcome: '$4.68M',
    outcomeDelta: '+21.8% YoY',
    confidence: 88,
  },
  {
    id: 'bear',
    name: 'Bear · Cloud freeze',
    description: 'Vendor cost spike sustained, hiring frozen for 2 quarters.',
    color: '#E11D2E',
    drivers: [
      { label: 'Sales headcount', value: 22, unit: 'reps', min: 12, max: 40, step: 1 },
      { label: 'Marketing spend', value: 128, unit: '$k / mo', min: 80, max: 320, step: 10 },
      { label: 'Avg deal size', value: 40, unit: '$k', min: 20, max: 80, step: 1 },
      { label: 'Win rate', value: 28, unit: '%', min: 12, max: 55, step: 1 },
    ],
    outcome: '$3.84M',
    outcomeDelta: '+0.8% YoY',
    confidence: 84,
  },
];

export interface ForecastRec {
  id: string;
  title: string;
  detail: string;
  impact: string;
  confidence: number;
  category: string;
}

export const forecastRecommendations: ForecastRec[] = [
  {
    id: 'fr_1',
    title: 'Reallocate 3 SDRs into Enterprise West',
    detail:
      'Modelled across 4 quarters, expanding the Western ABM motion returns the fastest payback (~11 weeks).',
    impact: '+$412K',
    confidence: 96,
    category: 'Revenue',
  },
  {
    id: 'fr_2',
    title: 'Cap mid-market discounts at 18%',
    detail:
      'Discount depth above 22% erodes profit margin by 3.1pts. Capping preserves ~$96K/mo without hurting win rate.',
    impact: '+$1.15M / yr',
    confidence: 92,
    category: 'Margin',
  },
  {
    id: 'fr_3',
    title: 'Launch retention offer for March cohort',
    detail:
      'SMB accounts from March show 6.4% churn risk in next 30 days. Targeted offer projected to save 41 accounts.',
    impact: '+41 accounts',
    confidence: 89,
    category: 'Retention',
  },
];

// ------- LIBRARY -------
export type LibraryItemType = 'report' | 'analysis' | 'dashboard';

export interface LibraryItem {
  id: string;
  title: string;
  type: LibraryItemType;
  tag: string;
  updated: string;
  owner: string;
  starred: boolean;
  views: number;
  charts?: number;
}

export const libraryItems: LibraryItem[] = [
  { id: 'lb_1', title: 'Q4 Executive Overview', type: 'report', tag: 'Board', updated: '2h ago', owner: 'Naman', starred: true, views: 128, charts: 12 },
  { id: 'lb_2', title: 'Western region deep-dive', type: 'analysis', tag: 'Growth', updated: '5h ago', owner: 'Priya', starred: false, views: 44 },
  { id: 'lb_3', title: 'CFO real-time dashboard', type: 'dashboard', tag: 'Finance', updated: 'yesterday', owner: 'Alex', starred: true, views: 220 },
  { id: 'lb_4', title: 'Retention risk model', type: 'analysis', tag: 'Retention', updated: 'yesterday', owner: 'Dana', starred: false, views: 62 },
  { id: 'lb_5', title: 'Sales performance — Q2', type: 'report', tag: 'Sales', updated: '2 days ago', owner: 'Priya', starred: false, views: 96, charts: 8 },
  { id: 'lb_6', title: 'Marketing attribution', type: 'dashboard', tag: 'Marketing', updated: '4 days ago', owner: 'Rhea', starred: false, views: 148 },
  { id: 'lb_7', title: 'FY26 revenue forecast', type: 'report', tag: 'Forecast', updated: '6 days ago', owner: 'Alex', starred: true, views: 74, charts: 5 },
  { id: 'lb_8', title: 'Customer segments (Q2)', type: 'analysis', tag: 'Segments', updated: '10 days ago', owner: 'Naman', starred: false, views: 33 },
  { id: 'lb_9', title: 'Cloud cost anomalies', type: 'dashboard', tag: 'Ops', updated: '2 weeks ago', owner: 'Dana', starred: false, views: 88 },
];

export interface LibraryActivity {
  id: string;
  who: string;
  action: string;
  target: string;
  when: string;
}

export const libraryActivity: LibraryActivity[] = [
  { id: 'la_1', who: 'Priya', action: 'edited', target: 'Sales performance — Q2', when: '12m ago' },
  { id: 'la_2', who: 'Naman', action: 'starred', target: 'CFO real-time dashboard', when: '1h ago' },
  { id: 'la_3', who: 'Alex', action: 'shared', target: 'FY26 revenue forecast', when: '3h ago' },
  { id: 'la_4', who: 'Dana', action: 'commented on', target: 'Retention risk model', when: 'yesterday' },
];

// ------- INTEGRATIONS -------
export type IntegrationStatus = 'connected' | 'available' | 'syncing' | 'error';

export interface IntegrationCard {
  id: string;
  name: string;
  category: string;
  description: string;
  status: IntegrationStatus;
  lastSync?: string;
  color: string;
  initial: string;
  popular?: boolean;
}

export const integrationCategories = [
  'All',
  'Warehouse',
  'CRM',
  'Marketing',
  'Billing',
  'Productivity',
  'Data science',
  'Storage',
] as const;

export const integrations: IntegrationCard[] = [
  { id: 'in_snow', name: 'Snowflake', category: 'Warehouse', description: 'Cloud data warehouse. Sync tables in near real-time.', status: 'connected', lastSync: '2 min ago', color: 'bg-cyan-100 text-cyan-800', initial: '❄', popular: true },
  { id: 'in_bq', name: 'BigQuery', category: 'Warehouse', description: 'Google Cloud analytics warehouse.', status: 'connected', lastSync: '8 min ago', color: 'bg-blue-100 text-blue-800', initial: 'Bq' },
  { id: 'in_pg', name: 'Postgres', category: 'Warehouse', description: 'Any Postgres 13+ instance.', status: 'available', color: 'bg-slate-100 text-slate-800', initial: 'Pg' },
  { id: 'in_db', name: 'Databricks', category: 'Data science', description: 'Lakehouse for analytics & ML.', status: 'available', color: 'bg-orange-100 text-orange-800', initial: 'DB', popular: true },
  { id: 'in_sf', name: 'Salesforce', category: 'CRM', description: 'CRM records, opportunities and pipelines.', status: 'connected', lastSync: '3 min ago', color: 'bg-sky-100 text-sky-800', initial: 'SF', popular: true },
  { id: 'in_hs', name: 'HubSpot', category: 'CRM', description: 'Contacts, deals and marketing funnels.', status: 'syncing', lastSync: 'in progress', color: 'bg-orange-100 text-orange-800', initial: 'HS' },
  { id: 'in_stripe', name: 'Stripe', category: 'Billing', description: 'Payments, subscriptions and revenue events.', status: 'connected', lastSync: '1 min ago', color: 'bg-indigo-100 text-indigo-800', initial: '$', popular: true },
  { id: 'in_qb', name: 'QuickBooks', category: 'Billing', description: 'Accounting ledger & financial statements.', status: 'available', color: 'bg-emerald-100 text-emerald-800', initial: 'QB' },
  { id: 'in_hubmk', name: 'HubSpot Marketing', category: 'Marketing', description: 'Campaigns, workflows and attribution.', status: 'available', color: 'bg-orange-100 text-orange-800', initial: 'HM' },
  { id: 'in_g', name: 'Google Analytics 4', category: 'Marketing', description: 'Website and product analytics.', status: 'connected', lastSync: '4 min ago', color: 'bg-amber-100 text-amber-800', initial: 'GA' },
  { id: 'in_slack', name: 'Slack', category: 'Productivity', description: 'Post alerts and reports into channels.', status: 'connected', lastSync: '30s ago', color: 'bg-violet-100 text-violet-800', initial: 'Sk' },
  { id: 'in_notion', name: 'Notion', category: 'Productivity', description: 'Sync reports into your team workspace.', status: 'available', color: 'bg-neutral-100 text-neutral-800', initial: 'No' },
  { id: 'in_s3', name: 'Amazon S3', category: 'Storage', description: 'Object storage for datasets and exports.', status: 'error', lastSync: 'failed 12m ago', color: 'bg-yellow-100 text-yellow-800', initial: 'S3' },
  { id: 'in_drive', name: 'Google Drive', category: 'Storage', description: 'Import spreadsheets and share exports.', status: 'available', color: 'bg-green-100 text-green-800', initial: 'GD' },
  { id: 'in_sap', name: 'SAP', category: 'Warehouse', description: 'Enterprise ERP data.', status: 'available', color: 'bg-blue-100 text-blue-800', initial: 'SA' },
  { id: 'in_looker', name: 'Looker', category: 'Data science', description: 'Semantic model & LookML integration.', status: 'available', color: 'bg-fuchsia-100 text-fuchsia-800', initial: 'Lk' },
];

// ------- ACCOUNT -------
export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Editor' | 'Viewer';
  lastActive: string;
  status: 'active' | 'invited';
}

export const teamMembers: TeamMember[] = [
  { id: 'tm_1', name: 'Naman Sharma', email: 'naman@daterex.io', role: 'Owner', lastActive: 'Just now', status: 'active' },
  { id: 'tm_2', name: 'Priya Kapoor', email: 'priya@daterex.io', role: 'Admin', lastActive: '12m ago', status: 'active' },
  { id: 'tm_3', name: 'Alex Chen', email: 'alex@daterex.io', role: 'Editor', lastActive: '2h ago', status: 'active' },
  { id: 'tm_4', name: 'Dana Ito', email: 'dana@daterex.io', role: 'Editor', lastActive: 'Yesterday', status: 'active' },
  { id: 'tm_5', name: 'Rhea Patel', email: 'rhea@daterex.io', role: 'Viewer', lastActive: '3 days ago', status: 'active' },
  { id: 'tm_6', name: 'Ken Watanabe', email: 'ken@partner.co', role: 'Viewer', lastActive: '—', status: 'invited' },
];

export interface ApiKey {
  id: string;
  label: string;
  prefix: string;
  scopes: string[];
  created: string;
  lastUsed: string;
}

export const apiKeys: ApiKey[] = [
  { id: 'k_1', label: 'Production dashboard', prefix: 'dx_live_9f2c', scopes: ['read:datasets', 'run:reports'], created: 'Aug 12, 2025', lastUsed: '2 minutes ago' },
  { id: 'k_2', label: 'CI · nightly refresh', prefix: 'dx_live_e18a', scopes: ['read:datasets', 'write:datasets'], created: 'Jul 04, 2025', lastUsed: 'Yesterday' },
  { id: 'k_3', label: 'Local development', prefix: 'dx_test_4d20', scopes: ['read:datasets'], created: 'Jun 21, 2025', lastUsed: '2 weeks ago' },
];

export interface NotificationPref {
  key: string;
  label: string;
  description: string;
  email: boolean;
  push: boolean;
  digest: boolean;
}

export const notificationPrefs: NotificationPref[] = [
  { key: 'alerts', label: 'Business alerts', description: 'Anomalies, threshold breaches and risk signals.', email: true, push: true, digest: false },
  { key: 'reports', label: 'Report generation', description: 'When executive reports finish rendering.', email: true, push: false, digest: true },
  { key: 'invites', label: 'Workspace invites', description: 'When a team member is added or removed.', email: true, push: false, digest: false },
  { key: 'ai', label: 'AI recommendations', description: 'Weekly digest of new recommendations.', email: false, push: false, digest: true },
  { key: 'security', label: 'Security events', description: 'Sign-ins, key rotations and permission changes.', email: true, push: true, digest: false },
];

export interface Session {
  id: string;
  device: string;
  location: string;
  ip: string;
  when: string;
  current: boolean;
}

export const sessions: Session[] = [
  { id: 's_1', device: 'MacBook Pro · Chrome 141', location: 'Bengaluru, IN', ip: '103.216.9.4', when: 'Active now', current: true },
  { id: 's_2', device: 'iPhone 16 · Safari', location: 'Bengaluru, IN', ip: '103.216.9.4', when: '2 hours ago', current: false },
  { id: 's_3', device: 'Windows · Firefox', location: 'Mumbai, IN', ip: '49.207.42.11', when: '3 days ago', current: false },
];

export const billingPlan = {
  name: 'Professional',
  seats: 6,
  seatLimit: 25,
  storage: '182 / 500 GB',
  price: '$249 / month',
  renews: 'Renews Feb 12, 2026',
  status: 'Active',
};

export const invoices = [
  { id: 'inv_1', number: 'INV-2601', amount: '$249.00', date: 'Jan 12, 2026', status: 'Paid' },
  { id: 'inv_2', number: 'INV-2528', amount: '$249.00', date: 'Dec 12, 2025', status: 'Paid' },
  { id: 'inv_3', number: 'INV-2461', amount: '$249.00', date: 'Nov 12, 2025', status: 'Paid' },
  { id: 'inv_4', number: 'INV-2402', amount: '$189.00', date: 'Oct 12, 2025', status: 'Paid' },
];

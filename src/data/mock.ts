// Mock data for the Daterex dashboard. Pure static values — no backend calls.
// All numbers, names and dates are illustrative for the design layer only.

export interface KpiPoint {
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  helper: string;
}

export const homeKpis: KpiPoint[] = [
  { label: 'Revenue', value: '$4.28M', delta: '+12.4%', positive: true, helper: 'vs last quarter' },
  { label: 'Profit margin', value: '23.8%', delta: '+2.1%', positive: true, helper: 'vs last quarter' },
  { label: 'Active customers', value: '9,412', delta: '+7.7%', positive: true, helper: 'this month' },
  { label: 'Churn', value: '2.4%', delta: '-0.6%', positive: true, helper: 'vs last month' },
];

export interface WorkspaceCard {
  id: string;
  name: string;
  plan: string;
  members: number;
  updated: string;
  color: string;
  initial: string;
}

export const recentWorkspaces: WorkspaceCard[] = [
  { id: 'ws_acme', name: 'Acme Corp HQ', plan: 'Professional', members: 24, updated: '3 minutes ago', color: 'bg-ink', initial: 'A' },
  { id: 'ws_northwind', name: 'Northwind Ventures', plan: 'Starter', members: 6, updated: '2 hours ago', color: 'bg-brand-600', initial: 'N' },
  { id: 'ws_orion', name: 'Orion Global', plan: 'Enterprise', members: 112, updated: 'Yesterday', color: 'bg-accent', initial: 'O' },
];

export interface AlertItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  severity: 'critical' | 'warning' | 'info' | 'success';
}

export const alerts: AlertItem[] = [
  {
    id: 'al_1',
    title: 'API costs spiked 34% overnight',
    detail: 'Anomaly detected in AWS_costs dataset · West region',
    time: '4m ago',
    severity: 'critical',
  },
  {
    id: 'al_2',
    title: 'Forecast model v2.1 retrained',
    detail: 'Confidence lifted to 98.4% on Revenue_Q3 forecast',
    time: '18m ago',
    severity: 'info',
  },
  {
    id: 'al_3',
    title: 'Retention improved in Enterprise cohort',
    detail: 'MoM churn dropped 0.8pts across 320 accounts',
    time: '1h ago',
    severity: 'success',
  },
  {
    id: 'al_4',
    title: 'Dataset Marketing_Q2 needs review',
    detail: '148 rows flagged as inconsistent by AI cleaning',
    time: '3h ago',
    severity: 'warning',
  },
];

export interface ReportItem {
  id: string;
  title: string;
  type: string;
  author: string;
  updated: string;
  status: 'ready' | 'draft' | 'processing';
  charts: number;
}

export const recentReports: ReportItem[] = [
  { id: 'rp_1', title: 'Q4 Executive Overview', type: 'Executive Report', author: 'Naman', updated: '2h ago', status: 'ready', charts: 12 },
  { id: 'rp_2', title: 'Sales performance — Western region', type: 'Regional deep-dive', author: 'Priya', updated: 'Yesterday', status: 'draft', charts: 8 },
  { id: 'rp_3', title: 'FY26 revenue forecast', type: 'Forecast', author: 'Alex', updated: '2 days ago', status: 'ready', charts: 5 },
];

export interface UploadItem {
  id: string;
  name: string;
  size: string;
  rows: string;
  columns: number;
  status: 'ready' | 'analyzing' | 'issues';
  uploadedBy: string;
  when: string;
}

export const recentUploads: UploadItem[] = [
  { id: 'up_1', name: 'Sales_2025_Q2.csv', size: '38.2 MB', rows: '412,088', columns: 24, status: 'ready', uploadedBy: 'Naman', when: 'just now' },
  { id: 'up_2', name: 'Marketing_campaigns.xlsx', size: '11.6 MB', rows: '84,304', columns: 18, status: 'analyzing', uploadedBy: 'Priya', when: '12m ago' },
  { id: 'up_3', name: 'HR_headcount.json', size: '2.1 MB', rows: '3,240', columns: 12, status: 'ready', uploadedBy: 'Alex', when: '2h ago' },
  { id: 'up_4', name: 'Ops_incidents.csv', size: '4.8 MB', rows: '18,932', columns: 9, status: 'issues', uploadedBy: 'Dana', when: 'yesterday' },
];

// Revenue vs Profit chart data
export const revenueSeries = [
  { month: 'Jan', revenue: 240, profit: 62 },
  { month: 'Feb', revenue: 296, profit: 74 },
  { month: 'Mar', revenue: 274, profit: 68 },
  { month: 'Apr', revenue: 342, profit: 88 },
  { month: 'May', revenue: 388, profit: 96 },
  { month: 'Jun', revenue: 412, profit: 104 },
  { month: 'Jul', revenue: 388, profit: 102 },
  { month: 'Aug', revenue: 456, profit: 118 },
  { month: 'Sep', revenue: 438, profit: 116 },
  { month: 'Oct', revenue: 502, profit: 132 },
  { month: 'Nov', revenue: 528, profit: 148 },
  { month: 'Dec', revenue: 584, profit: 168 },
];

export const regions = [
  { region: 'North America', revenue: 1820, growth: 14.2 },
  { region: 'Europe', revenue: 1204, growth: 9.8 },
  { region: 'Asia Pacific', revenue: 968, growth: 22.4 },
  { region: 'Latin America', revenue: 214, growth: 4.6 },
  { region: 'MEA', revenue: 78, growth: -1.8 },
];

export const productMix = [
  { name: 'Platform', value: 42, color: '#0F172A' },
  { name: 'Add-ons', value: 26, color: '#2563EB' },
  { name: 'Services', value: 18, color: '#E11D2E' },
  { name: 'Marketplace', value: 14, color: '#94A3B8' },
];

export interface Insight {
  id: string;
  title: string;
  detail: string;
  impact: 'high' | 'medium' | 'low';
  category: string;
}

export const smartInsights: Insight[] = [
  {
    id: 'in_1',
    title: 'West region drives 68% of Q2 growth',
    detail: 'Enterprise accounts in the Western region grew 3.4x faster than the company average. Doubling down on ABM there could return an additional $412k next quarter.',
    impact: 'high',
    category: 'Growth',
  },
  {
    id: 'in_2',
    title: 'Discount depth erodes Q3 profit',
    detail: 'Sales discounts above 22% are eroding profit margin by 3.1pts. Capping mid-market discounts at 18% recovers ~$96k monthly.',
    impact: 'medium',
    category: 'Margin',
  },
  {
    id: 'in_3',
    title: 'Retention window closing for SMB',
    detail: 'SMB cohorts from March show a 6.4% risk of churning in the next 30 days. Targeted onboarding nudge could save 41 accounts.',
    impact: 'high',
    category: 'Retention',
  },
];

export interface Recommendation {
  id: string;
  title: string;
  savings: string;
  detail: string;
  category: string;
}

export const recommendations: Recommendation[] = [
  {
    id: 'rc_1',
    title: 'Rightsize idle EC2 fleet',
    savings: '$186,400 / yr',
    detail: 'Switch analytics workload to Graviton and consolidate 12 idle instances.',
    category: 'Cloud spend',
  },
  {
    id: 'rc_2',
    title: 'Launch retention campaign for SMB',
    savings: '41 accounts',
    detail: 'Targeted onboarding for the March cohort — projected 8.2% churn drop.',
    category: 'Retention',
  },
  {
    id: 'rc_3',
    title: 'Rebalance sales headcount to West',
    savings: '+$412K',
    detail: 'Shift 3 SDRs from LATAM to the Western enterprise motion.',
    category: 'Revenue',
  },
];

export interface DataQualityCheck {
  key: string;
  label: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
}

export const qualityChecks: DataQualityCheck[] = [
  { key: 'completeness', label: 'Completeness', status: 'pass', detail: '99.4% of required fields present' },
  { key: 'validity', label: 'Validity', status: 'pass', detail: 'Types & ranges verified' },
  { key: 'uniqueness', label: 'Uniqueness', status: 'warn', detail: '148 potential duplicate transactions' },
  { key: 'consistency', label: 'Consistency', status: 'pass', detail: 'Aligned across dataset joins' },
  { key: 'freshness', label: 'Freshness', status: 'pass', detail: 'Last sync 4 minutes ago' },
  { key: 'anomalies', label: 'Anomalies', status: 'warn', detail: '3 statistical outliers flagged' },
];

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  confidence?: number;
  sources?: { name: string; type: string }[];
  time: string;
}

export const initialChat: ChatMessage[] = [
  {
    id: 'm_1',
    role: 'user',
    content: 'What drove revenue growth in Q2 across regions?',
    time: '10:24',
  },
  {
    id: 'm_2',
    role: 'assistant',
    content:
      "Revenue grew 18.4% in Q2, led by the Western region (+34.2%) followed by Asia Pacific (+22.4%). Two dynamics: (1) three new enterprise contracts closed in April together representing $780k ARR, and (2) SMB renewals in the West improved 12pts after the new onboarding flow shipped.",
    confidence: 96,
    sources: [
      { name: 'Sales_2025_Q2.csv', type: 'Dataset' },
      { name: 'Regional_forecast.xlsx', type: 'Dataset' },
      { name: 'Retention_notes.md', type: 'Knowledge' },
    ],
    time: '10:24',
  },
  {
    id: 'm_3',
    role: 'user',
    content: 'Which specific customers contributed most?',
    time: '10:26',
  },
  {
    id: 'm_4',
    role: 'assistant',
    content:
      "Top 5 contributors in Q2: Orion Global ($312k), Northwind ($196k), Apex Retail ($158k), Zenith Health ($144k) and Velocity Media ($121k). Together they represent 42% of net-new ARR. Would you like me to model an expansion scenario for the top three?",
    confidence: 92,
    sources: [
      { name: 'CRM_snapshot.csv', type: 'Dataset' },
      { name: 'ARR_by_account.xlsx', type: 'Dataset' },
    ],
    time: '10:26',
  },
];

export const suggestedPrompts = [
  'Show me quarterly revenue by segment',
  'What are the biggest risks this month?',
  'Which product line drove the most growth?',
  'Forecast Q4 revenue with 95% confidence',
  'Explain the churn spike in enterprise cohort',
];

export const connectors = [
  { name: 'Snowflake', category: 'Warehouse', status: 'Connected', logo: '❄' },
  { name: 'BigQuery', category: 'Warehouse', status: 'Connected', logo: 'Bq' },
  { name: 'Postgres', category: 'Database', status: 'Not connected', logo: 'Pg' },
  { name: 'Salesforce', category: 'CRM', status: 'Connected', logo: 'SF' },
  { name: 'HubSpot', category: 'CRM', status: 'Not connected', logo: 'HS' },
  { name: 'Stripe', category: 'Billing', status: 'Connected', logo: '$' },
  { name: 'SAP', category: 'ERP', status: 'Not connected', logo: 'SA' },
  { name: 'Databricks', category: 'Warehouse', status: 'Not connected', logo: 'DB' },
];

export interface HealthMetric {
  key: string;
  label: string;
  value: string;
  score: number;
  tone: 'brand' | 'success' | 'warning' | 'danger';
  detail: string;
}

export const businessHealth: HealthMetric[] = [
  { key: 'growth', label: 'Growth', value: 'A+', score: 94, tone: 'success', detail: 'Revenue up 18.4% YoY' },
  { key: 'profit', label: 'Profitability', value: 'A', score: 88, tone: 'brand', detail: 'Margins improving 2.1pts' },
  { key: 'retention', label: 'Retention', value: 'B+', score: 76, tone: 'warning', detail: 'SMB cohort at risk' },
  { key: 'risk', label: 'Risk exposure', value: 'A-', score: 82, tone: 'brand', detail: 'Cloud + FX concentration' },
];

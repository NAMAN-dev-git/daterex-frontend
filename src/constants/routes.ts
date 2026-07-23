export const ROUTES = {
  root: '/',
  landing: '/',
  pricing: '/pricing',
  enterprise: '/enterprise',
  docs: '/docs',
  auth: '/auth',
  dashboard: '/dashboard',
  upload: '/dashboard/upload',
  analytics: '/dashboard/analytics',
  chat: '/dashboard/chat',
  report: '/dashboard/report',
  forecast: '/dashboard/forecast',
  reports: '/dashboard/reports',
  library: '/dashboard/library',
  integrations: '/dashboard/integrations',
  settings: '/dashboard/settings',
  account: '/dashboard/account',
  notFound: '*',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

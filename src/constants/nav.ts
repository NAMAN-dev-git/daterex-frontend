import {
  LayoutDashboard,
  LineChart,
  FileText,
  BookOpen,
  Plug,
  UserCog,
  Upload,
  MessagesSquare,
  Sparkles,
} from 'lucide-react';
import { ROUTES } from './routes';

export const MARKETING_NAV = [
  { label: 'Product', href: `${ROUTES.landing}#product` },
  { label: 'Pricing', href: ROUTES.pricing },
  { label: 'Enterprise', href: ROUTES.enterprise },
  { label: 'Docs', href: ROUTES.docs },
] as const;

export const SIDEBAR_NAV = [
  { label: 'Overview', href: ROUTES.dashboard, icon: LayoutDashboard, exact: true },
  { label: 'Upload data', href: ROUTES.upload, icon: Upload },
  { label: 'Analytics', href: ROUTES.analytics, icon: LineChart },
  { label: 'AI Chat', href: ROUTES.chat, icon: MessagesSquare },
  { label: 'Forecast Studio', href: ROUTES.forecast, icon: Sparkles },
  { label: 'Executive Report', href: ROUTES.report, icon: FileText },
] as const;

export const SIDEBAR_NAV_SECONDARY = [
  { label: 'Knowledge Library', href: ROUTES.library, icon: BookOpen },
  { label: 'Integrations Hub', href: ROUTES.integrations, icon: Plug },
] as const;

export const SIDEBAR_NAV_ACCOUNT = [
  { label: 'Account Center', href: ROUTES.account, icon: UserCog },
] as const;

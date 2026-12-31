import {
  Bot,
  Brush,
  CalendarCheck,
  ChartNoAxesColumnIncreasing,
  ChartNoAxesCombined,
  CodeXml,
  CreditCard,
  Database,
  Dumbbell,
  FileSearch,
  Gauge,
  Globe,
  LayoutDashboard,
  Link2,
  MapPin,
  Megaphone,
  Monitor,
  MousePointerClick,
  PhoneCall,
  Rocket,
  Scissors,
  Send,
  Server,
  Sparkles,
  Target,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/**
 * Central icon registry. Sections reference icons by string key from
 * `content/site.ts`, which keeps the content layer free of React imports.
 */
export const icons = {
  // SEO pillars
  onpage: FileSearch,
  offpage: Link2,
  local: MapPin,
  analytics: Gauge,

  // Ads journey
  spend: Wallet,
  clicks: MousePointerClick,
  leads: TrendingUp,
  bookings: CalendarCheck,
  revenue: TrendingUp,

  // Automation flow
  lead: UserPlus,
  qualify: Sparkles,
  followup: Send,
  booked: CalendarCheck,
  crm: Database,

  // Services (salon & gym)
  dashboard: LayoutDashboard,
  growth: ChartNoAxesCombined,
  globe: Globe,
  megaphone: Megaphone,
  phoneCall: PhoneCall,

  // Case studies
  scissors: Scissors,
  dumbbell: Dumbbell,

  // Careers
  code: CodeXml,
  server: Server,
  brush: Brush,
  rocket: Rocket,
  users: Users,
  chart: ChartNoAxesColumnIncreasing,

  // Misc
  target: Target,
  bot: Bot,
  monitor: Monitor,
  card: CreditCard,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof icons;

export function Icon({
  name,
  size = 24,
  strokeWidth = 2,
  className,
}: {
  name: IconKey;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  const Cmp = icons[name];
  return <Cmp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}


import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  Power,
  Waves,
  Droplets,
  ShieldAlert,
  Wrench,
  Map,
  BarChart3,
  Users,
  Building,
  Siren,
  FileText,
  MessageSquare,
  Bot,
} from 'lucide-react';

export type NavItem = {
  path: string;
  title: string;
  icon: LucideIcon;
  translationKey: string;
};

export type UserRole = 'vwsc' | 'gp_head' | 'engineer' | 'public_user';

export const roles: Record<
  UserRole,
  { name: string; permissions: string[] }
> = {
  vwsc: {
    name: 'VWSC Member / Operator',
    permissions: [
      '/dashboard',
      '/alerts',
      '/pump-status',
      '/water-level',
      '/water-quality',
      '/leakage-reporting',
      '/maintenance',
      '/analysis',
      '/atlas',
    ],
  },
  gp_head: {
    name: 'Gram Panchayat Head',
    permissions: [
      '/dashboard',
      '/alerts',
      '/pump-status',
      '/water-level',
      '/water-quality',
      '/leakage-reporting',
      '/maintenance',
      '/analysis',
      '/atlas',
    ],
  },
  engineer: {
    name: 'Block/District Engineer',
    permissions: ['/dashboard', '/alerts', '/analysis', '/atlas'],
  },
  public_user: {
    name: 'Public User',
    permissions: ['/public/dashboard', '/public-alerts', '/public/quality', '/public/complaints', '/public/assistant'],
  }
};

export const allNavItems: NavItem[] = [
  { path: '/dashboard', title: 'Dashboard', icon: LayoutDashboard, translationKey: 'nav_dashboard' },
  { path: '/alerts', title: 'Alerts', icon: Siren, translationKey: 'nav_alerts' },
  { path: '/pump-status', title: 'Pump Status', icon: Power, translationKey: 'nav_pump_status' },
  { path: '/water-level', title: 'Water Level', icon: Waves, translationKey: 'nav_water_level' },
  { path: '/water-quality', title: 'Water Quality', icon: Droplets, translationKey: 'nav_water_quality' },
  { path: '/leakage-reporting', title: 'Leakage Reporting', icon: ShieldAlert, translationKey: 'nav_leakage_reporting' },
  { path: '/maintenance', title: 'Maintenance', icon: Wrench, translationKey: 'nav_maintenance' },
  { path: '/analysis', title: 'Weekly Analysis', icon: BarChart3, translationKey: 'nav_analysis' },
  { path: '/atlas', title: 'Atlas (GIS)', icon: Map, translationKey: 'nav_atlas' },
  // Public user specific
  { path: '/public/dashboard', title: 'Home', icon: LayoutDashboard, translationKey: 'nav_public_home' },
  { path: '/public-alerts', title: 'Alerts', icon: Siren, translationKey: 'nav_public_alerts'},
  { path: '/public/quality', title: 'Water Quality', icon: Droplets, translationKey: 'nav_public_quality' },
  { path: '/public/complaints', title: 'Complaints', icon: MessageSquare, translationKey: 'nav_public_complaints' },
  { path: '/public/assistant', title: 'Assistant', icon: Bot, translationKey: 'nav_public_assistant' },
];

export const getNavItemsForRole = (role: UserRole): NavItem[] => {
  const allowedPaths = roles[role].permissions;
  return allNavItems.filter((item) => allowedPaths.includes(item.path));
};

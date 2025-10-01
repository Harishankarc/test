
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
} from 'lucide-react';

export type NavItem = {
  path: string;
  title: string;
  icon: LucideIcon;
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
    permissions: ['/public/dashboard', '/public/quality', '/public/complaints'],
  }
};

export const allNavItems: NavItem[] = [
  { path: '/dashboard', title: 'Dashboard', icon: LayoutDashboard },
  { path: '/alerts', title: 'Alerts', icon: Siren },
  { path: '/pump-status', title: 'Pump Status', icon: Power },
  { path: '/water-level', title: 'Water Level', icon: Waves },
  { path: '/water-quality', title: 'Water Quality', icon: Droplets },
  { path: '/leakage-reporting', title: 'Leakage Reporting', icon: ShieldAlert },
  { path: '/maintenance', title: 'Maintenance', icon: Wrench },
  { path: '/analysis', title: 'Weekly Analysis', icon: BarChart3 },
  { path: '/atlas', title: 'Atlas (GIS)', icon: Map },
  // Public user specific
  { path: '/public/dashboard', title: 'Home', icon: LayoutDashboard },
  { path: '/public/quality', title: 'Water Quality', icon: Droplets },
  { path: '/public/complaints', title: 'Complaints', icon: MessageSquare },
];

export const getNavItemsForRole = (role: UserRole): NavItem[] => {
  const allowedPaths = roles[role].permissions;
  return allNavItems.filter((item) => allowedPaths.includes(item.path));
};

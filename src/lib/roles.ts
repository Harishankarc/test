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
} from 'lucide-react';

export type NavItem = {
  path: string;
  title: string;
  icon: LucideIcon;
};

export type UserRole = 'operator' | 'vwsc' | 'gp_head' | 'engineer';

export const roles: Record<
  UserRole,
  { name: string; permissions: string[] }
> = {
  operator: {
    name: 'Operator / Field Staff',
    permissions: [
      '/dashboard',
      '/pump-status',
      '/water-level',
      '/water-quality',
      '/leakage-reporting',
      '/maintenance',
      '/atlas',
    ],
  },
  vwsc: {
    name: 'VWSC Member',
    permissions: [
      '/dashboard',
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
    permissions: ['/dashboard', '/analysis', '/atlas'],
  },
};

export const allNavItems: NavItem[] = [
  { path: '/dashboard', title: 'Dashboard', icon: LayoutDashboard },
  { path: '/pump-status', title: 'Pump Status', icon: Power },
  { path: '/water-level', title: 'Water Level', icon: Waves },
  { path: '/water-quality', title: 'Water Quality', icon: Droplets },
  { path: '/leakage-reporting', title: 'Leakage Reporting', icon: ShieldAlert },
  { path: '/maintenance', title: 'Maintenance', icon: Wrench },
  { path: '/analysis', title: 'Weekly Analysis', icon: BarChart3 },
  { path: '/atlas', title: 'Atlas (GIS)', icon: Map },
];

export const getNavItemsForRole = (role: UserRole): NavItem[] => {
  const allowedPaths = roles[role].permissions;
  return allNavItems.filter((item) => allowedPaths.includes(item.path));
};

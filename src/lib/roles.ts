
import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  Power,
  Waves,
  Droplets,
  ShieldAlert,
  Wrench,
  BarChart3,
  Users,
  Building,
  Siren,
  FileText,
  MessageSquare,
  Bot,
  Home,
  Map,
  Camera,
  User,
  Settings,
  ClipboardList,
  CheckSquare,
  AlertTriangle,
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
      '/operator-profile',
      '/pump-status',
      '/water-level',
      '/water-quality',
      '/leakage-reporting',
      '/maintenance',
      '/atlas',
      '/map',
      '/analysis',
      '/photo-locator',
      '/profile',
    ],
  },
  gp_head: {
    name: 'Gram Panchayat Head',
    permissions: [
      '/dashboard',
      '/all-village-pumps',
      '/all-village-water-levels',
      '/water-quality-inspection',
      '/maintenance',
      '/atlas',
      '/map',
      '/analysis',
      '/photo-locator',
      '/profile',
    ],
  },
  engineer: {
    name: 'Block/District Engineer',
    permissions: ['/dashboard', '/atlas', '/map', '/alerts', '/analysis', '/photo-locator', '/profile'],
  },
  public_user: {
    name: 'Public User',
    permissions: ['/home', '/public-alerts', '/public/complaints', '/public/complaints/new', '/assistant', '/profile'],
  }
};

export const allNavItems: NavItem[] = [
  { path: '/dashboard', title: 'Dashboard', icon: LayoutDashboard, translationKey: 'nav_dashboard' },
  { path: '/operator-profile', title: 'Operator Profile', icon: Settings, translationKey: 'nav_operator_profile' },
  { path: '/pump-status', title: 'Pump Status', icon: Power, translationKey: 'nav_pump_status' },
  { path: '/water-level', title: 'Water Level', icon: Waves, translationKey: 'nav_water_level' },
  { path: '/all-village-pumps', title: 'All Village Pumps', icon: Power, translationKey: 'nav_all_village_pumps'},
  { path: '/all-village-water-levels', title: 'All Village Water Levels', icon: Waves, translationKey: 'nav_all_village_water_levels'},
  { path: '/water-quality-inspection', title: 'Water Quality Inspection', icon: Droplets, translationKey: 'nav_water_quality_inspection' },
  { path: '/water-quality', title: 'Log Water Quality Test', icon: Droplets, translationKey: 'nav_water_quality' },
  { path: '/leakage-reporting', title: 'Leakage Reporting', icon: ShieldAlert, translationKey: 'nav_leakage_reporting' },
  { path: '/maintenance', title: 'Citizen Complaints', icon: Wrench, translationKey: 'nav_maintenance' },
  { path: '/atlas', title: 'Atlas (GIS)', icon: Map, translationKey: 'nav_atlas' },
  { path: '/map', title: 'Fullscreen Map', icon: Map, translationKey: 'nav_map' },
  { path: '/analysis', title: 'Weekly Analysis', icon: BarChart3, translationKey: 'nav_analysis' },
  { path: '/photo-locator', title: 'Photo Locator', icon: Camera, translationKey: 'nav_photo_locator'},
  { path: '/profile', title: 'Profile', icon: User, translationKey: 'nav_profile' },
  // Public user specific
  { path: '/home', title: 'Home', icon: Home, translationKey: 'nav_public_home' },
  { path: '/public-alerts', title: 'Alerts', icon: Siren, translationKey: 'nav_public_alerts'},
  { path: '/public/complaints', title: 'Report Issue', icon: AlertTriangle, translationKey: 'nav_public_complaints' },
  { path: '/assistant', title: 'Assistant', icon: Bot, translationKey: 'nav_public_assistant' },
];

// Updated to filter out the now-removed atlas page for relevant roles
export const getNavItemsForRole = (role: UserRole): NavItem[] => {
  const allowedPaths = roles[role].permissions;
  return allNavItems.filter((item) => {
      // Hide the fullscreen map link from the sidebar nav itself, but keep the permission
      if (item.path === '/map') return false;

      // Do not show profile link in sidebar, it is in the user dropdown
      if (item.path === '/profile') return false;

      // Do not show the 'new complaint' form in the nav
      if (item.path === '/public/complaints/new') return false;

      // Always show atlas nav item for roles that should have it
      if(item.path === '/atlas' && ['vwsc', 'gp_head', 'engineer'].includes(role)) {
          return true;
      }
      return allowedPaths.includes(item.path)
  });
};

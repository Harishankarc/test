
import type { LeakageReport } from "@/components/dashboard/leakage-report-list";
import {
  AlertTriangle,
  Droplet,
  PowerOff,
  Gauge,
  Clock,
  Pipeline,
  Waves,
  LucideIcon,
  HelpCircle,
  ShieldQuestion,
  type LucideProps,
} from 'lucide-react';

export type PumpStatus = {
  id: string;
  location: string;
  status: 'Running' | 'Off' | 'Fault';
  runningSince: string;
  lastLog: string;
  voltage: number;
  current: number;
};

export const pumpStatusData: PumpStatus[] = [
  { id: 'PMP-001', location: 'Main Well', status: 'Running', runningSince: '4h 30m', lastLog: '2 mins ago', voltage: 415, current: 20 },
  { id: 'PMP-002', location: 'River Intake', status: 'Off', runningSince: 'N/A', lastLog: '1 hour ago', voltage: 0, current: 0 },
  { id: 'PMP-003', location: 'Borewell 1', status: 'Running', runningSince: '1h 15m', lastLog: '5 mins ago', voltage: 412, current: 18 },
  { id: 'PMP-004', location: 'Borewell 2', status: 'Fault', runningSince: 'N/A', lastLog: '3 hours ago', voltage: 380, current: 15 },
];

export type AllVillagePumpStatus = {
  villageName: string;
  pumpId: string;
  status: 'Running' | 'Off' | 'Fault';
};

export const allVillagePumpsData: AllVillagePumpStatus[] = [
    { villageName: 'Lepakshi', pumpId: 'PMP-LPK-01', status: 'Running' },
    { villageName: 'Lepakshi', pumpId: 'PMP-LPK-02', status: 'Off' },
    { villageName: 'Kothapatnam', pumpId: 'PMP-KTP-01', status: 'Running' },
    { villageName: 'Kothapatnam', pumpId: 'PMP-KTP-02', status: 'Fault' },
    { villageName: 'Chettipalayam', pumpId: 'PMP-CTP-01', status: 'Off' },
    { villageName: 'Melur', pumpId: 'PMP-MEL-01', status: 'Running' },
];

export type WaterLevel = {
    id: string;
    location: string;
    level: number; // percentage
    capacity: number; // in liters
    lastUpdated: string;
}

export const waterLevelData: WaterLevel[] = [
    { id: 'TNK-01', location: 'Main OHT', level: 75, capacity: 50000, lastUpdated: '10 mins ago' },
    { id: 'TNK-02', location: 'Hamlet 1 OHT', level: 90, capacity: 20000, lastUpdated: '5 mins ago' },
    { id: 'TNK-03', location: 'School Reservoir', level: 40, capacity: 10000, lastUpdated: '1 hour ago' },
];

export type AllVillageWaterLevel = {
    villageName: string;
    tankId: string;
    level: number; // percentage
};

export const allVillageWaterLevelsData: AllVillageWaterLevel[] = [
    { villageName: 'Lepakshi', tankId: 'OHT-LPK-01', level: 85 },
    { villageName: 'Kothapatnam', tankId: 'OHT-KTP-01', level: 60 },
    { villageName: 'Chettipalayam', tankId: 'OHT-CTP-01', level: 95 },
    { villageName: 'Melur', tankId: 'OHT-MEL-01', level: 70 },
    { villageName: 'Kunuthuru', tankId: 'OHT-KNT-01', level: 50 },
];

export type MaintenanceTask = {
    id: string;
    title: string;
    area: string;
    village: string;
    status: 'Todo' | 'In Progress' | 'Done';
    assignedTo: string;
    reportedOn: string;
    priority: 'High' | 'Medium' | 'Low';
}

export const maintenanceTaskData: MaintenanceTask[] = [
    { id: 'MNT-101', title: 'Leakage near school', area: 'Pipeline D4', village: 'Lepakshi', status: 'In Progress', assignedTo: 'Ram Singh', reportedOn: '2024-07-28', priority: 'High' },
    { id: 'MNT-102', title: 'Valve 7 not opening', area: 'Valve Cluster 2', village: 'Lepakshi', status: 'Todo', assignedTo: 'Unassigned', reportedOn: '2024-07-29', priority: 'Medium' },
    { id: 'MNT-103', title: 'Pump 2 abnormal noise', area: 'River Intake', village: 'Kothapatnam', status: 'Todo', assignedTo: 'Sita Devi', reportedOn: '2024-07-29', priority: 'High' },
    { id: 'MNT-104', title: 'Chlorine dosing unit cleaning', area: 'Main OHT', village: 'Kothapatnam', status: 'Done', assignedTo: 'Ram Singh', reportedOn: '2024-07-25', priority: 'Low' },
    { id: 'MNT-105', title: 'Low pressure at public tap', area: 'Chettipalayam Center', village: 'Chettipalayam', status: 'Todo', assignedTo: 'Unassigned', reportedOn: '2024-07-30', priority: 'Medium' },
];

export const weeklySupplyData = [
    { day: 'Mon', hours: 7.5 },
    { day: 'Tue', hours: 8 },
    { day: 'Wed', hours: 7 },
    { day: 'Thu', hours: 8.2 },
    { day: 'Fri', hours: 7.8 },
    { day: 'Sat', hours: 8.5 },
    { day: 'Sun', hours: 8.5 },
];

export const leakageReports: LeakageReport[] = [
  {
    id: 'LEAK-001',
    operatorId: 'OP-01',
    operatorName: 'Ram Singh',
    location: { latitude: 13.8065, longitude: 77.6085 },
    manualLocationDescription: "Near village school",
    leakType: 'Major',
    description: 'Main pipeline to Hamlet B seems to be leaking heavily.',
    mediaUrls: [],
    status: 'Pending Approval',
    reportedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
  },
  {
    id: 'LEAK-002',
    operatorId: 'OP-02',
    operatorName: 'Sita Devi',
    location: { latitude: 13.8015, longitude: 77.616 },
    manualLocationDescription: 'Distribution line, Ward 3',
    leakType: 'Minor',
    description: 'Small but steady drip from the distribution line joint.',
    mediaUrls: [],
    status: 'Approved',
    reportedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    approvedAt: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'LEAK-003',
    operatorId: 'OP-01',
    operatorName: 'Ram Singh',
    location: { latitude: 13.7975, longitude: 77.6125 },
    manualLocationDescription: 'South Colony Tap Stand',
    leakType: 'Burst',
    description: 'Pipe has burst at the public tap stand. Water gushing out.',
    mediaUrls: [],
    status: 'In Progress',
    reportedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
    approvedAt: new Date(Date.now() - 3.5 * 60 * 60 * 1000).toISOString(),
    repairStartedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
  },
  {
    id: 'LEAK-004',
    operatorId: 'OP-02',
    operatorName: 'Sita Devi',
    location: { latitude: 13.8085, longitude: 77.6045 },
    manualLocationDescription: 'Near Main Pump House',
    leakType: 'Minor',
    description: 'Initial report was a false alarm. No leak found.',
    mediaUrls: [],
    status: 'Rejected',
    reportedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    rejectionReason: 'No leak found upon inspection by GP member.',
    rejectedAt: new Date(Date.now() - 1.9 * 24 * 60 * 60 * 1000).toISOString(),
  },
];


export type Alert = {
  id: string;
  type: 'Leakage' | 'Water Quality' | 'Pump Fault';
  priority: 'High' | 'Medium' | 'Low';
  title: string;
  description: string;
  timestamp: string;
  details: Record<string, string | number>;
}

export const alertData: Alert[] = [
    {
      id: 'A-009',
      type: 'Leakage',
      priority: 'High',
      title: 'Major Leakage in Ramapuram',
      description: 'Significant water loss reported on Mount Poonamallee Road.',
      timestamp: 'Just now',
      details: {
        "State": "Tamil Nadu",
        "District": "Chennai",
        "Mandal": "Ramapuram",
        "Panchayat": "Ramapuram",
        "Pipeline ID": "RMP-DIST-01",
        "Reported By": "Flow Sensor",
        "Coordinates": "13.034° N, 80.187° E",
      }
    },
    {
      id: 'A-010',
      type: 'Pump Fault',
      priority: 'Medium',
      title: 'T. Nagar Pump Overheating',
      description: 'The main pump at Panagal Park is showing high temperature warnings.',
      timestamp: '15 mins ago',
      details: {
        "State": "Tamil Nadu",
        "District": "Chennai",
        "Mandal": "T. Nagar",
        "Panchayat": "T. Nagar",
        "Pump ID": "TNG-PMP-01",
        "Current Temp": "85°C",
        "Threshold": "75°C",
      }
    },
    {
      id: 'A-011',
      type: 'Water Quality',
      priority: 'High',
      title: 'High Chlorine in Alwarpet',
      description: 'Chlorine levels at TTK Road are higher than the safe limit.',
      timestamp: '30 mins ago',
      details: {
        "State": "Tamil Nadu",
        "District": "Chennai",
        "Mandal": "Teynampet",
        "Panchayat": "Alwarpet",
        "Parameter": "Chlorine",
        "Value": "1.8 ppm",
        "Safe Limit": "0.5 - 1.5 ppm",
      }
    },
    { 
      id: 'A-007', type: 'Leakage', priority: 'High', 
      title: 'Leak on Kunuthuru East Line', 
      description: 'Leak reported on the East Colony distribution line in Kunuthuru.', 
      timestamp: '5 mins ago',
      details: {
        "Panchayat": "Kunuthuru",
        "Pipeline ID": "KNT-LAT-E-01",
        "Pipeline Name": "East Colony Laterals",
        "Reported By": "AI System",
        "Coordinates": "14.4175° N, 77.7115° E"
      }
    },
    { 
      id: 'A-008', type: 'Pump Fault', priority: 'Medium', 
      title: 'Kunuthuru Pump Fault', 
      description: 'Borewell Pump 3 in Kunuthuru is reporting intermittent faults.', 
      timestamp: '45 mins ago',
      details: {
        "Panchayat": "Kunuthuru",
        "Pump ID": "KNT-PMP-01",
        "Fault Details": "Intermittent power loss, voltage drops below 390V.",
        "Status": "Running (with faults)"
      }
    },
    { 
      id: 'A-005', type: 'Leakage', priority: 'High', 
      title: 'Leak on Main Feeder', 
      description: 'Leak on main feeder line near Adinarayanappa house.', 
      timestamp: '1 hour ago',
      details: {
        "Panchayat": "Lepakshi",
        "Pipeline ID": "LPK-MAIN-01",
        "Pipeline Name": "Lepakshi Main Feeder",
        "Reported By": "Villager Call",
        "Coordinates": "13.8065° N, 77.6085° E"
      }
    },
    { 
      id: 'A-006', type: 'Leakage', priority: 'Medium', 
      title: 'Leak on Temple Line', 
      description: 'Minor leak on Temple Distribution Line near the community hall.', 
      timestamp: '1 hour 15 mins ago',
      details: {
        "Panchayat": "Lepakshi",
        "Pipeline ID": "LPK-DIST-TPL",
        "Pipeline Name": "Temple Road Distribution",
        "Reported By": "VWSC Member",
        "Coordinates": "13.8015° N, 77.616° E"
      }
    },
    { 
      id: 'A-001', type: 'Leakage', priority: 'High', 
      title: 'Major Leakage Detected', 
      description: 'Significant water loss from main pipeline to Hamlet B.', 
      timestamp: '2 hours ago',
      details: {
        "Panchayat": "XYZ Panchayat",
        "Pipeline ID": "pl-dist-a",
        "Pipeline Name": "Hamlet A Distribution",
        "Reported By": "Flow Sensor",
        "Water Loss": "200 liters/hour"
      }
    },
    { 
      id: 'A-002', type: 'Pump Fault', priority: 'Medium', 
      title: 'Pump 4 showing fault', 
      description: 'Pump at Borewell 2 is not operational. Voltage is low.', 
      timestamp: '3 hours ago',
      details: {
        "Pump ID": "PMP-004",
        "Location": "Borewell 2",
        "Fault Details": "Low voltage (380V). Not starting.",
        "Status": "Fault"
      }
    },
    { 
      id: 'A-003', type: 'Water Quality', priority: 'High', 
      title: 'High Turbidity at River Intake', 
      description: 'Turbidity at 2.5 NTU, which is above the safe limit.', 
      timestamp: '1 day ago',
      details: {
        "Location": "River Intake",
        "Parameter": "Turbidity",
        "Value": "2.5 NTU",
        "Safe Limit": "< 1 NTU",
        "Action": "Increased coagulation dose."
      }
    },
    { 
      id: 'A-004', type: 'Leakage', priority: 'Low', 
      title: 'Minor Leakage Reported', 
      description: 'Small leak reported in distribution line, Ward 3.', 
      timestamp: '1 day ago',
      details: {
        "Panchayat": "XYZ Panchayat",
        "Location": "Ward 3, near community tap",
        "Reported By": "Public User",
        "Estimated Loss": "30 liters/hour"
      }
    },
];

export type SupplyTiming = {
    area: string;
    time: string;
    status: 'Completed' | 'Ongoing' | 'Upcoming';
};
  
export const supplyTimingsData: SupplyTiming[] = [
    { area: 'Hamlet 1, 2', time: '6:00 AM - 8:00 AM', status: 'Completed' },
    { area: 'Hamlet 3, 4', time: '8:30 AM - 10:30 AM', status: 'Ongoing' },
    { area: 'Village Center', time: '5:00 PM - 7:00 PM', status: 'Upcoming' },
];

export type PublicComplaintCategory = {
  value: string;
  label: string;
  icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>;
};

export const publicComplaintCategories: PublicComplaintCategory[] = [
  { value: 'no-water', label: 'No Water Supply', icon: PowerOff },
  { value: 'leakage', label: 'Water Leakage', icon: Droplet },
  { value: 'burst', label: 'Pipeline Burst', icon: Pipeline },
  { value: 'pressure', label: 'Low Pressure', icon: Gauge },
  { value: 'contaminated', label: 'Contaminated/Muddy Water', icon: Droplet },
  { value: 'pump-fault', label: 'Pump Not Working', icon: PowerOff },
  { value: 'overflow', label: 'Overflow from Tank', icon: Waves },
  { value: 'timing', label: 'Irregular Water Timing', icon: Clock },
  { value: 'other', label: 'Other', icon: HelpCircle },
];

export type PublicComplaint = {
  id: string;
  category: PublicComplaintCategory;
  description: string;
  location: { auto?: string; manual: string; };
  media: string[];
  status: 'Submitted' | 'Under Review' | 'Assigned' | 'Work In Progress' | 'Completed' | 'Rejected' | 'Delayed';
  submittedAt: string;
};

export const publicComplaintsData: PublicComplaint[] = [
  {
    id: 'COMP-001',
    category: publicComplaintCategories[1],
    description: 'There is a small leak near the main road junction. Water is pooling on the road.',
    location: { auto: 'Kothapatnam, Prakasam', manual: 'Near the banyan tree' },
    media: [],
    status: 'Submitted',
    submittedAt: '2024-08-15T10:00:00Z',
  },
  {
    id: 'COMP-002',
    category: publicComplaintCategories[4],
    description: 'The water from the public tap is very muddy and has a bad smell.',
    location: { auto: 'Kothapatnam, Prakasam', manual: 'Fisherman Colony Public Tap' },
    media: [],
    status: 'Assigned',
    submittedAt: '2024-08-14T14:30:00Z',
  },
  {
    id: 'COMP-003',
    category: publicComplaintCategories[0],
    description: 'We have not received any water for the last 2 days.',
    location: { auto: 'Lepakshi, Anathapuram', manual: 'South Colony, last street' },
    media: [],
    status: 'Completed',
    submittedAt: '2024-08-12T08:00:00Z',
  },
];

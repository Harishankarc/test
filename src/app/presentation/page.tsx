
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/icons/logo';
import {
  BarChart3,
  Bot,
  Camera,
  Droplets,
  FileText,
  Home,
  LayoutDashboard,
  Map,
Siren,
  ShieldAlert,
  Power,
  Wrench,
  Waves,
  MessageSquare,
  Users,
  UserCog,
  MapPin,
  Settings,
  Bell,
  Eye,
  Activity,
  GitGraph,
  Share2,
} from 'lucide-react';
import Image from 'next/image';

const SolutionSection = () => (
  <Card className="bg-white/80 backdrop-blur-sm h-full">
    <CardHeader>
      <CardTitle className="text-2xl font-bold text-center text-blue-800 tracking-wider">SOLUTION</CardTitle>
    </CardHeader>
    <CardContent>
      <ul className="space-y-3 text-gray-700">
        <li className="flex items-center gap-3"><GitGraph className="h-5 w-5 text-primary" />Real-time Pipeline Monitoring</li>
        <li className="flex items-center gap-3"><Eye className="h-5 w-5 text-primary" />AI-Powered Anomaly Detection</li>
        <li className="flex items-center gap-3"><Activity className="h-5 w-5 text-primary" />Predictive Maintenance Alerts</li>
        <li className="flex items-center gap-3"><Share2 className="h-5 w-5 text-primary" />Unified Multi-Role Portal</li>
        <li className="flex items-center gap-3"><Bot className="h-5 w-5 text-primary" />AI Assistant for Public & Staff</li>
        <li className="flex items-center gap-3"><Users className="h-5 w-5 text-primary" />Offline-First Capability</li>
      </ul>
    </CardContent>
  </Card>
);

const InnovationSection = () => (
  <Card className="bg-white/80 backdrop-blur-sm h-full">
    <CardHeader>
      <CardTitle className="text-2xl font-bold text-center text-blue-800 tracking-wider">INNOVATION</CardTitle>
    </CardHeader>
    <CardContent>
      <ul className="space-y-3 text-gray-700">
        <li className="flex items-center gap-3"><Eye className="h-5 w-5 text-primary" />Proactive AI Surveillance</li>
        <li className="flex items-center gap-3"><Power className="h-5 w-5 text-primary" />Low-Connectivity Offline Mode</li>
        <li className="flex items-center gap-3"><Bot className="h-5 w-5 text-primary" />GenAI for Issue Prioritization</li>
        <li className="flex items-center gap-3"><Users className="h-5 w-5 text-primary" />Gamified Water Conservation</li>
      </ul>
    </CardContent>
  </Card>
);

const PortalCard = ({ title, features, icon }: { title: string; features: { name: string; icon: React.ElementType }[], icon: React.ElementType }) => {
  const Icon = icon;
  return (
    <Card className="bg-white/90 backdrop-blur-sm flex-1">
      <CardHeader className="text-center bg-blue-600 text-white rounded-t-lg py-3">
        <CardTitle className="text-lg font-semibold flex items-center justify-center gap-2"><Icon className="h-5 w-5" />{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-4 text-sm">
        <div className="flex items-center gap-2 mb-3">
            <Logo className="h-7 w-7 text-primary"/>
            <span className="font-bold text-primary">Jala Suraksha</span>
        </div>
        <ul className="space-y-2">
          {features.map(feature => (
            <li key={feature.name} className="flex items-center gap-2 text-gray-600">
              <feature.icon className="h-4 w-4 text-gray-500" />
              <span>{feature.name}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

const MultilingualSupport = () => (
    <Card className="bg-white/80 backdrop-blur-sm col-span-1 md:col-span-2">
        <CardHeader>
            <CardTitle className="text-xl font-bold text-center text-blue-800">Multilingual Support</CardTitle>
            <p className="text-center text-sm text-gray-500">Choose the language for your Jala Suraksha experience.</p>
        </CardHeader>
        <CardContent className="flex justify-center">
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 text-center">
                <div className="p-2 rounded-lg border">English</div>
                <div className="p-2 rounded-lg border">हिंदी</div>
                <div className="p-2 rounded-lg border">தமிழ்</div>
                <div className="p-2 rounded-lg border">తెలుగు</div>
                <div className="p-2 rounded-lg border">ಕನ್ನಡ</div>
                <div className="p-2 rounded-lg border">मराठी</div>
                <div className="p-2 rounded-lg border">മലയാളം</div>
            </div>
        </CardContent>
    </Card>
);


export default function PresentationPage() {

    const publicFeatures = [
        { name: 'Home', icon: Home },
        { name: 'Public Alerts', icon: Siren },
        { name: 'Report an Issue', icon: MessageSquare },
        { name: 'Jala Suraksha Assistant', icon: Bot },
    ];

    const operatorFeatures = [
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'Atlas (GIS)', icon: Map },
        { name: 'Alerts', icon: Siren },
        { name: 'Pump Status', icon: Power },
        { name: 'Water Levels', icon: Waves },
        { name: 'Water Quality', icon: Droplets },
        { name: 'Maintenance Tasks', icon: Wrench },
        { name: 'Leakage Reporting', icon: ShieldAlert },
        { name: 'Photo Locator', icon: Camera },
    ];

    const engineerFeatures = [
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'Atlas (GIS)', icon: Map },
        { name: 'Weekly Analysis', icon: BarChart3 },
        { name: 'Alerts', icon: Siren },
        { name: 'Maintenance', icon: Wrench },
        { name: 'Photo Locator', icon: Camera },
    ];
    
    const adminFeatures = [
        { name: 'Dashboard', icon: LayoutDashboard },
        { name: 'User Management', icon: Users },
        { name: 'System Configuration', icon: Settings },
        { name: 'GIS Data Management', icon: MapPin },
        { name: 'System-wide Analytics', icon: BarChart3 },
        { name: 'Broadcast Notifications', icon: Bell },
    ];

  return (
    <div className="min-h-screen w-full presentation-bg p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
                <Logo className="h-12 w-12 text-blue-700" />
                <h1 className="text-2xl md:text-3xl font-extrabold text-blue-800 tracking-tight">
                    Jala Suraksha: <span className="font-light">Smart Water Grid for a Secure Future</span>
                </h1>
            </div>
            <div className="flex items-center gap-3">
                <span className="font-bold text-lg text-blue-700">SIH 2025</span>
                <Image src="https://www.sih.gov.in/img/logo.png" alt="SIH Logo" width={60} height={60} />
            </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-6">
            <SolutionSection />
            <InnovationSection />
          </div>

          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <PortalCard title="Public Portal" features={publicFeatures} icon={Users}/>
            <PortalCard title="Operator/VWSC Portal" features={operatorFeatures} icon={UserCog}/>
            <PortalCard title="Engineer Portal" features={engineerFeatures} icon={UserCog}/>
            <PortalCard title="Admin Portal" features={adminFeatures} icon={UserCog}/>
            <MultilingualSupport />
          </div>
        </main>
        
        <footer className="text-center mt-8 text-blue-700 font-bold text-lg">
            Jala Suraksha
        </footer>
      </div>
    </div>
  );
}

'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, MessageSquare, User, UserCog, AlertTriangle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const ContactCard = ({
  role,
  name,
  phone,
  available,
  icon: Icon,
  isEmergency = false,
}: {
  role: string;
  name: string;
  phone: string;
  available?: string;
  icon: React.ElementType;
  isEmergency?: boolean;
}) => (
  <Card className={isEmergency ? 'bg-destructive/10 border-destructive' : ''}>
    <CardHeader className="pb-4">
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-full ${isEmergency ? 'bg-destructive' : 'bg-primary/10'}`}>
          <Icon className={`h-6 w-6 ${isEmergency ? 'text-destructive-foreground' : 'text-primary'}`} />
        </div>
        <div>
          <CardTitle className={`text-lg ${isEmergency ? 'text-destructive-foreground' : ''}`}>{role}</CardTitle>
          <CardDescription className={isEmergency ? 'text-destructive-foreground/80' : ''}>{name}</CardDescription>
        </div>
      </div>
    </CardHeader>
    <CardContent>
      <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="space-y-1">
            <p className="font-mono text-lg">{phone}</p>
            {available && <p className="text-xs text-muted-foreground">{available}</p>}
        </div>
        <div className="flex gap-2">
          <Button variant={isEmergency ? 'destructive' : 'outline'} size="sm" asChild>
            <a href={`tel:${phone.replace(/\s/g, '')}`}>
              <Phone className="mr-2 h-4 w-4" /> Call Now
            </a>
          </Button>
          <Button variant="outline" size="sm" asChild>
             <a href={`sms:${phone.replace(/\s/g, '')}`}>
                <MessageSquare className="mr-2 h-4 w-4" /> Message
            </a>
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default function ContactPanchayatPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
            <CardTitle>Contact Support</CardTitle>
            <CardDescription>Reach out to the appropriate authority for your issue.</CardDescription>
        </CardHeader>
      </Card>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-primary">Primary Contacts</h2>
        <ContactCard
          role="Gram Panchayat Helpline"
          name="Panchayat Office"
          phone="08555-288123"
          available="Mon-Sat, 9 AM - 6 PM"
          icon={User}
        />
        <ContactCard
          role="Pump Operator"
          name="Ram Singh"
          phone="+91 98765 43210"
          available="Working hours only"
          icon={UserCog}
        />
      </div>

      <Separator />

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-primary">Escalation Contacts</h2>
        <ContactCard
          role="Block Engineer (JJM)"
          name="Suresh Kumar"
          phone="+91 87654 32109"
          available="For unresolved issues"
          icon={UserCog}
        />
      </div>

       <Separator />

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-destructive">Emergency Contacts</h2>
         <ContactCard
          role="Emergency Helpline"
          name="District Control Room"
          phone="1077"
          available="24/7 for major incidents"
          icon={AlertTriangle}
          isEmergency
        />
      </div>
    </div>
  );
}

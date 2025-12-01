'use client';

import React, { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  AlertTriangle,
  Wrench,
  Clock,
  CheckCircle,
  Megaphone,
  Paintbrush,
} from 'lucide-react';
import { communityUpdatesData, CommunityUpdate } from '@/lib/placeholder-data';
import { format, formatDistanceToNow } from 'date-fns';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from '@/components/ui/separator';

const updateIcons = {
  Emergency: AlertTriangle,
  Maintenance: Wrench,
  'Supply Timings': Clock,
  'Completed Works': CheckCircle,
  General: Megaphone,
};

const statusConfig = {
  Scheduled: { variant: 'default', label: 'Scheduled', icon: Clock },
  'In Progress': { variant: 'secondary', label: 'In Progress', icon: Wrench },
  Completed: { variant: 'outline', label: 'Completed', icon: CheckCircle },
  Cancelled: { variant: 'destructive', label: 'Cancelled', icon: AlertTriangle },
} as const;

function UpdateCard({ update }: { update: CommunityUpdate }) {
  const Icon = updateIcons[update.type] || Megaphone;
  const StatusIcon = statusConfig[update.status].icon;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="cursor-pointer hover:border-primary transition-all">
          <CardHeader className="flex-row items-start gap-4 space-y-0 pb-4">
            <div className="bg-primary/10 p-3 rounded-full border border-primary/20">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-lg mb-1">{update.title}</CardTitle>
              <CardDescription>{update.description}</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex items-center justify-between text-xs text-muted-foreground">
             <Badge variant={statusConfig[update.status].variant} className="flex items-center gap-1.5">
                <StatusIcon className="h-3 w-3" />
                {statusConfig[update.status].label}
            </Badge>
            <span>{formatDistanceToNow(new Date(update.postedAt), { addSuffix: true })}</span>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">{update.title}</DialogTitle>
          <DialogDescription className="flex items-center gap-4 pt-2">
            <Badge variant="secondary">{update.type}</Badge>
            <span>Posted {formatDistanceToNow(new Date(update.postedAt), { addSuffix: true })} by {update.authority}</span>
          </DialogDescription>
        </DialogHeader>
        <Separator />
        <div className="space-y-4">
            {update.imageUrl && (
                <div className="rounded-lg overflow-hidden border">
                    <Image src={update.imageUrl} alt={update.title} width={600} height={400} className="object-cover" />
                </div>
            )}
            <p className="text-sm text-foreground leading-relaxed">
                {update.description}
            </p>
            {update.timeline && (
                <Alert className="bg-blue-50 border-blue-200 text-blue-800">
                    <Clock className="h-4 w-4 !text-blue-800" />
                    <AlertTitle className="font-semibold">Schedule</AlertTitle>
                    <AlertDescription className="!text-blue-700">
                        {update.timeline}
                    </AlertDescription>
                </Alert>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function CommunityUpdatesPage() {
  const [filter, setFilter] = useState('All Updates');

  const highPriorityAlert = useMemo(
    () => communityUpdatesData.find((u) => u.isHighPriority),
    []
  );

  const filteredUpdates = useMemo(() => {
    const sorted = communityUpdatesData.sort(
      (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
    );
    if (filter === 'All Updates') {
      return sorted;
    }
    return sorted.filter((u) => u.type === filter);
  }, [filter]);

  const filterTabs = ['All Updates', 'Emergency', 'Supply Timings', 'Maintenance', 'Completed Works'];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Megaphone className="h-6 w-6 text-primary" />
            Community Updates
          </CardTitle>
          <CardDescription>
            Latest announcements and updates from the Gram Panchayat regarding water supply.
          </CardDescription>
        </CardHeader>
      </Card>
      
      {highPriorityAlert && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle className="font-bold">{highPriorityAlert.title}</AlertTitle>
          <AlertDescription>{highPriorityAlert.description}</AlertDescription>
        </Alert>
      )}

      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto">
          {filterTabs.map((tab) => (
            <TabsTrigger key={tab} value={tab} className="whitespace-normal">
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="mt-6 space-y-4">
            {filteredUpdates.map((update) => (
                <UpdateCard key={update.id} update={update} />
            ))}
        </div>
      </Tabs>
    </div>
  );
}

    
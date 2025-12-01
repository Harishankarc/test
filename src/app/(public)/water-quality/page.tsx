'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, Droplets } from 'lucide-react';
import { PublicWaterQualityHistory } from '@/components/public/water-quality-history';


export default function PublicWaterQualityPage() {

  return (
    <div className="space-y-6">
        <Card>
            <CardHeader className="flex-row items-center justify-between">
                <div>
                <CardTitle className="flex items-center gap-2">
                    <Droplets className="h-6 w-6 text-primary" />
                    Water Quality
                </CardTitle>
                <CardDescription>
                    Report observations and view recent test history.
                </CardDescription>
                </div>
                <Button asChild>
                <Link href="/water-quality/report">
                    <PlusCircle className="mr-2 h-4 w-4" /> Report an Observation
                </Link>
                </Button>
            </CardHeader>
            <CardContent>
                <PublicWaterQualityHistory />
            </CardContent>
        </Card>
    </div>
  );
}

'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplets } from 'lucide-react';
import { WaterQualityHistory } from '@/components/dashboard/water-quality-history';

export default function WaterQualityInspectionPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Droplets className="h-6 w-6 text-primary" />
          Water Quality Inspection
        </CardTitle>
        <CardDescription>
          Review recent water quality test results from all villages.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <WaterQualityHistory mostRecentTest={null} />
      </CardContent>
    </Card>
  );
}

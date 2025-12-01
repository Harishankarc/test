
'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { allVillageWaterLevelsData } from '@/lib/placeholder-data';
import { Waves } from 'lucide-react';

export default function AllVillageWaterLevelsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Waves className="h-6 w-6 text-primary" />
          All Village Water Levels
        </CardTitle>
        <CardDescription>
          An overview of the current water levels in the main overhead tanks (OHTs) across all villages.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {allVillageWaterLevelsData.map((tank) => (
            <div key={tank.tankId}>
                <div className="flex justify-between mb-2">
                    <div>
                        <span className="font-semibold">{tank.villageName}</span>
                        <span className="text-sm text-muted-foreground ml-2">({tank.tankId})</span>
                    </div>
                    <span className="font-bold text-lg">{tank.level}%</span>
                </div>
                <Progress value={tank.level} aria-label={`${tank.villageName} water level at ${tank.level}%`}/>
            </div>
        ))}
      </CardContent>
    </Card>
  );
}

'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Hand } from 'lucide-react';
import { useWaterLevel } from '@/hooks/use-water-level';

export function ManualLevelUpdate() {
  const { updateLevel, isUpdating } = useWaterLevel('TNK-01'); // Target the Main OHT

  const handleUpdate = (level: number) => {
    updateLevel(level);
  };

  const levels = [
    { label: 'Empty', value: 0 },
    { label: '50%', value: 50 },
    { label: '75%', value: 75 },
    { label: '85%', value: 85 },
    { label: 'Full', value: 100 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Hand className="h-5 w-5 text-primary" />
          Manual Tank Level
        </CardTitle>
        <CardDescription>Override calculated level for the Main OHT based on visual check.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-3 sm:grid-cols-5 gap-2">
        {levels.map(({ label, value }) => (
          <Button
            key={value}
            variant="outline"
            onClick={() => handleUpdate(value)}
            disabled={isUpdating}
          >
            {label}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}

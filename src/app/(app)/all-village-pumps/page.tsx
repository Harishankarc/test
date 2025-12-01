
'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { allVillagePumpsData } from '@/lib/placeholder-data';
import { cn } from '@/lib/utils';
import { Power } from 'lucide-react';

const getStatusVariant = (status: 'Running' | 'Off' | 'Fault') => {
  switch (status) {
    case 'Running':
      return 'default';
    case 'Off':
      return 'secondary';
    case 'Fault':
      return 'destructive';
  }
};

export default function AllVillagePumpsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Power className="h-6 w-6 text-primary" />
          All Village Pumps Status
        </CardTitle>
        <CardDescription>
          An overview of the operational status of pumps across all villages in this Gram Panchayat.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Village Name</TableHead>
              <TableHead>Pump ID</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Voltage (V)</TableHead>
              <TableHead>Current (A)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allVillagePumpsData.map((pump) => (
              <TableRow key={pump.pumpId}>
                <TableCell className="font-medium">{pump.villageName}</TableCell>
                <TableCell>{pump.pumpId}</TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(pump.status)}>{pump.status}</Badge>
                </TableCell>
                <TableCell>{pump.voltage}</TableCell>
                <TableCell>{pump.current}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

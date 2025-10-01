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
import { pumpStatusData } from '@/lib/placeholder-data';
import type { PumpStatus } from '@/lib/placeholder-data';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { PumpPerformanceChart } from '@/components/dashboard/pump-performance-chart';

const statusVariant: { [key in PumpStatus['status']]: 'default' | 'secondary' | 'destructive' } = {
  Running: 'default',
  Off: 'secondary',
  Fault: 'destructive',
};

export default function PumpStatusPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Pump Status</CardTitle>
            <CardDescription>Live operational status of all pumps.</CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" /> Log Pump Status
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pump ID</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Running For</TableHead>
                <TableHead>Voltage (V)</TableHead>
                <TableHead>Current (A)</TableHead>
                <TableHead className="text-right">Last Log</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pumpStatusData.map((pump) => (
                <TableRow key={pump.id}>
                  <TableCell className="font-medium">{pump.id}</TableCell>
                  <TableCell>{pump.location}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[pump.status]}>{pump.status}</Badge>
                  </TableCell>
                  <TableCell>{pump.runningSince}</TableCell>
                  <TableCell>{pump.voltage}</TableCell>
                  <TableCell>{pump.current}</TableCell>
                  <TableCell className="text-right">{pump.lastLog}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
            <CardTitle>Pump Performance Trends</CardTitle>
            <CardDescription>Hourly running time over the last 24 hours.</CardDescription>
        </CardHeader>
        <CardContent>
            <PumpPerformanceChart />
        </CardContent>
      </Card>
    </div>
  );
}

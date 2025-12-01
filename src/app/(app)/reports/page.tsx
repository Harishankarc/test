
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
import { Download, FileText } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const monthlyReports = [
  {
    month: 'July 2024',
    fileName: 'MPR_July_2024.pdf',
    summary: '8% increase in supply hours, 3 critical alerts resolved.',
    generatedOn: '2024-08-01',
  },
  {
    month: 'June 2024',
    fileName: 'MPR_June_2024.pdf',
    summary: 'Successfully completed OHT cleaning across 5 panchayats.',
    generatedOn: '2024-07-01',
  },
  {
    month: 'May 2024',
    fileName: 'MPR_May_2024.pdf',
    summary: 'Reduced non-revenue water by 2% through proactive leak repairs.',
    generatedOn: '2024-06-01',
  },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            Reports & Official Documents
          </CardTitle>
          <CardDescription>
            Access auto-generated monthly progress reports and other official
            documents for your block.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Month</TableHead>
                <TableHead>Summary</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {monthlyReports.map((report) => (
                <TableRow key={report.month}>
                  <TableCell className="font-semibold">{report.month}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {report.summary}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}


'use client';

import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, FilePlus, Loader2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getUserRole } from '@/lib/auth';
import type { UserRole } from '@/lib/roles';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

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
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchRole = async () => {
      const role = await getUserRole();
      setUserRole(role);
    };
    fetchRole();
  }, []);

  const handleSaveDocument = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    // Simulate saving document
    setTimeout(() => {
        setIsSaving(false);
        toast({
            title: 'Document Saved',
            description: 'Your report has been saved successfully.',
        });
        // Here you would typically clear the form
    }, 1500);
  }

  return (
    <div className="space-y-6">
      {userRole === 'vwsc' && (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FilePlus className="h-6 w-6 text-primary" />
                    Create New Report/Document
                </CardTitle>
                <CardDescription>
                    Use this section to write and save official documents or daily reports.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSaveDocument} className="space-y-4">
                    <Input placeholder="Document Title" required />
                    <Textarea placeholder="Start writing your report here..." rows={10} required />
                    <Button type="submit" disabled={isSaving}>
                        {isSaving ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Saving...
                            </>
                        ) : (
                            'Save Document'
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
      )}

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

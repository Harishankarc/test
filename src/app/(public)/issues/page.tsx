'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, MessageSquare } from 'lucide-react';
import { initialPublicIssues } from '@/lib/placeholder-data';
import type { PublicIssue } from '@/lib/placeholder-data';
import { IssueList } from '@/components/public/issue-list';

export default function IssuesPage() {
  const [issues, setIssues] = useState<PublicIssue[]>(initialPublicIssues);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-6 w-6 text-primary" />
                Report an Issue
            </CardTitle>
            <CardDescription>
              See your submitted issues or raise a new one.
            </CardDescription>
          </div>
          <Button asChild>
            <Link href="/issues/new">
              <PlusCircle className="mr-2 h-4 w-4" /> Raise New Issue
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <h2 className="text-lg font-semibold mb-4">My Submitted Issues</h2>
          <IssueList issues={issues} />
        </CardContent>
      </Card>
    </div>
  );
}

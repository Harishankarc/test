import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { LeakageReportList } from '@/components/dashboard/leakage-report-list';
import { PrioritizeRepairs } from '@/components/dashboard/prioritize-repairs';

export default function LeakageReportingPage() {
    return (
        <div className="space-y-6">
             <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Leakage Reports</CardTitle>
                        <CardDescription>Report and track pipeline leakages and damages.</CardDescription>
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" /> Report New Leakage
                    </Button>
                </CardHeader>
                <CardContent>
                    <LeakageReportList />
                </CardContent>
            </Card>

            <PrioritizeRepairs />
        </div>
    );
}

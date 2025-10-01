import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { WaterQualityLogForm } from '@/components/dashboard/water-quality-log-form';
import { WaterQualityHistory } from '@/components/dashboard/water-quality-history';
import { WaterQualityAiAnalysis } from '@/components/dashboard/water-quality-ai-analysis';

export default function WaterQualityPage() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                    <Card>
                        <CardHeader>
                            <CardTitle>Log Water Quality</CardTitle>
                            <CardDescription>Enter results from portable water test kits.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <WaterQualityLogForm />
                        </CardContent>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                    <WaterQualityHistory />
                </div>
            </div>
            <div>
                <WaterQualityAiAnalysis />
            </div>
        </div>
    );
}

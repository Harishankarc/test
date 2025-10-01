
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const latestQualityData = {
    date: "2024-07-30 08:00 AM",
    tds: { value: 280, status: "Safe" },
    turbidity: { value: 0.9, status: "Safe" },
    chlorine: { value: 0.7, status: "Safe" },
};

const history = [
    { date: '2024-07-29 10:00', location: 'Main Tank', ph: 7.4, turbidity: 0.8, chlorine: 0.6, tds: 250, status: 'Safe' },
    { date: '2024-07-29 08:00', location: 'Hamlet 1 Tap', ph: 7.3, turbidity: 0.9, chlorine: 0.5, tds: 255, status: 'Safe' },
    { date: '2024-07-28 18:00', location: 'River Intake', ph: 6.8, turbidity: 2.5, chlorine: 0.2, tds: 310, status: 'Alert' },
    { date: '2024-07-28 10:00', location: 'Main Tank', ph: 7.5, turbidity: 0.7, chlorine: 0.7, tds: 240, status: 'Safe' },
];


export default function PublicWaterQualityPage() {

    const getStatusVariant = (status: string) => {
        if (status === 'Safe') return 'secondary';
        return 'destructive';
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Latest Water Quality</CardTitle>
                    <CardDescription>Last tested on: {latestQualityData.date}</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-secondary/50 text-center">
                        <p className="text-sm text-muted-foreground">TDS (ppm)</p>
                        <p className="text-3xl font-bold">{latestQualityData.tds.value}</p>
                        <Badge variant={getStatusVariant(latestQualityData.tds.status)}>{latestQualityData.tds.status}</Badge>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary/50 text-center">
                        <p className="text-sm text-muted-foreground">Turbidity (NTU)</p>
                        <p className="text-3xl font-bold">{latestQualityData.turbidity.value}</p>
                        <Badge variant={getStatusVariant(latestQualityData.turbidity.status)}>{latestQualityData.turbidity.status}</Badge>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary/50 text-center">
                        <p className="text-sm text-muted-foreground">Chlorine (ppm)</p>
                        <p className="text-3xl font-bold">{latestQualityData.chlorine.value}</p>
                        <Badge variant={getStatusVariant(latestQualityData.chlorine.status)}>{latestQualityData.chlorine.status}</Badge>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Test History</CardTitle>
                    <CardDescription>History of water quality tests from various locations.</CardDescription>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date & Time</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead>TDS</TableHead>
                                <TableHead>Turbidity</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {history.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell>{item.date}</TableCell>
                                    <TableCell>{item.location}</TableCell>
                                    <TableCell>{item.tds}</TableCell>
                                    <TableCell>{item.turbidity}</TableCell>
                                    <TableCell>
                                        <Badge variant={item.status === 'Safe' ? 'secondary' : 'destructive'}>{item.status}</Badge>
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

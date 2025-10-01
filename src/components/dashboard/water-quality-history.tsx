import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const history = [
    { date: '2024-07-29 10:00', location: 'Main Tank', ph: 7.4, turbidity: 0.8, chlorine: 0.6, tds: 250, status: 'Safe' },
    { date: '2024-07-29 08:00', location: 'Hamlet 1 Tap', ph: 7.3, turbidity: 0.9, chlorine: 0.5, tds: 255, status: 'Safe' },
    { date: '2024-07-28 18:00', location: 'River Intake', ph: 6.8, turbidity: 2.5, chlorine: 0.2, tds: 310, status: 'Alert' },
    { date: '2024-07-28 10:00', location: 'Main Tank', ph: 7.5, turbidity: 0.7, chlorine: 0.7, tds: 240, status: 'Safe' },
];

export function WaterQualityHistory() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Test History</CardTitle>
                <CardDescription>Last 10 water quality test results.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date & Time</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>pH</TableHead>
                            <TableHead>Turbidity</TableHead>
                            <TableHead>Chlorine</TableHead>
                            <TableHead>TDS</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {history.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell>{item.date}</TableCell>
                                <TableCell>{item.location}</TableCell>
                                <TableCell>{item.ph}</TableCell>
                                <TableCell>{item.turbidity}</TableCell>
                                <TableCell>{item.chlorine}</TableCell>
                                <TableCell>{item.tds}</TableCell>
                                <TableCell>
                                    <Badge variant={item.status === 'Safe' ? 'secondary' : 'destructive'}>{item.status}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

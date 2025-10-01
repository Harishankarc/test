import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { leakageReports } from "@/lib/placeholder-data"
import { Badge } from "@/components/ui/badge"

export function LeakageReportList() {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Location</TableHead>
                    <TableHead>Affected Population</TableHead>
                    <TableHead>Water Loss Rate</TableHead>
                    <TableHead>GPS Coordinates</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {leakageReports.map((report, index) => (
                    <TableRow key={index}>
                        <TableCell className="font-medium">{report.location}</TableCell>
                        <TableCell>{report.affectedPopulation}</TableCell>
                        <TableCell>{report.waterLossRate}</TableCell>
                        <TableCell>{report.gpsCoordinates}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}

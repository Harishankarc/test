import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { waterLevelData } from "@/lib/placeholder-data"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { PlusCircle, TrendingUp } from "lucide-react"
import { WaterLevelTrendChart } from "@/components/dashboard/water-level-trend-chart"

export default function WaterLevelPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Tank Water Levels</CardTitle>
                        <CardDescription>Live status of all water tanks and reservoirs.</CardDescription>
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Entry
                    </Button>
                </CardHeader>
                <CardContent className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {waterLevelData.map((tank) => (
                        <Card key={tank.id}>
                            <CardHeader>
                                <CardTitle className="text-lg">{tank.location}</CardTitle>
                                <CardDescription>{(tank.capacity / 1000)}k Liters Capacity</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <div className="flex justify-between items-baseline">
                                    <span className="text-3xl font-bold">{tank.level}%</span>
                                    <span className="text-xs text-muted-foreground">Updated {tank.lastUpdated}</span>
                                </div>
                                <Progress value={tank.level} className="h-3" />
                            </CardContent>
                        </Card>
                    ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Main OHT Level Trend (Last 24h)
                    </CardTitle>
                    <CardDescription>Hourly water level fluctuations in the main overhead tank.</CardDescription>
                </CardHeader>
                <CardContent>
                    <WaterLevelTrendChart />
                </CardContent>
            </Card>
        </div>
    )
}

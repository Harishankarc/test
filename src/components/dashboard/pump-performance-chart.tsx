"use client"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"
import { ChartTooltipContent, ChartContainer, ChartTooltip } from "@/components/ui/chart"

const data = [
  { name: "PMP-001", hours: 20 },
  { name: "PMP-002", hours: 8 },
  { name: "PMP-003", hours: 15 },
  { name: "PMP-004", hours: 3 },
]

const chartConfig = {
  hours: {
    label: "Hours",
    color: "hsl(var(--primary))",
  },
}

export function PumpPerformanceChart() {
  return (
    <div className="h-[300px]">
        <ChartContainer config={chartConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} accessibilityLayer>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                    dataKey="name"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    label={{ value: 'Running Hours (last 24h)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: 'hsl(var(--muted-foreground))' }, dy: 50 }}
                />
                <ChartTooltip
                    cursor={{ fill: 'hsl(var(--accent) / 0.1)' }}
                    content={<ChartTooltipContent />}
                />
                <Bar dataKey="hours" fill="var(--color-hours)" radius={[4, 4, 0, 0]} />
            </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
    </div>
  )
}

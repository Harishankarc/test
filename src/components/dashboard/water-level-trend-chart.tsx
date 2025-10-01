"use client"
import { Area, LineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, AreaChart } from "recharts"
import { ChartTooltipContent, ChartContainer, ChartTooltip } from "@/components/ui/chart"

const data = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, '0')}:00`,
  level: 60 + Math.sin(i / 4) * 20 + Math.random() * 5,
}));

const chartConfig = {
  level: {
    label: "Level",
    color: "hsl(var(--primary))",
  },
};

export function WaterLevelTrendChart() {
  return (
    <div className="h-[300px]">
       <ChartContainer config={chartConfig} className="h-full w-full">
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart
            data={data}
            accessibilityLayer
            margin={{
                top: 5,
                right: 10,
                left: -10,
                bottom: 0,
            }}
            >
            <CartesianGrid strokeDasharray="3 3" vertical={false}/>
            <XAxis
                dataKey="hour"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value, index) => index % 4 === 0 ? value : ''}
            />
            <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
            />
            <ChartTooltip
                cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '3 3' }}
                content={<ChartTooltipContent formatter={(value) => `${Number(value).toFixed(1)}%`} />}
            />
            <defs>
                <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-level)" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="var(--color-level)" stopOpacity={0}/>
                </linearGradient>
            </defs>
            <Area type="monotone" dataKey="level" stroke="var(--color-level)" fillOpacity={1} fill="url(#colorLevel)" />
            </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  )
}

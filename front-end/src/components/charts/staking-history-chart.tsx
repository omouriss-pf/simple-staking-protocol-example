"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { date: "2024-06-01", totalStaked: 105000 },
  { date: "2024-06-02", totalStaked: 108000 },
  { date: "2024-06-03", totalStaked: 107500 },
  { date: "2024-06-04", totalStaked: 112000 },
  { date: "2024-06-05", totalStaked: 115000 },
  { date: "2024-06-06", totalStaked: 118000 },
  { date: "2024-06-07", totalStaked: 121000 },
  { date: "2024-06-08", totalStaked: 123000 },
  { date: "2024-06-09", totalStaked: 120500 },
  { date: "20_06_10", totalStaked: 125430 },
]

const chartConfig = {
  totalStaked: {
    label: "Total Staked",
    color: "hsl(var(--primary))",
  },
}

export default function StakingHistoryChart() {
  return (
    <div className="h-[250px] w-full">
        <ChartContainer config={chartConfig} className="h-full w-full">
            <AreaChart
                accessibilityLayer
                data={chartData}
                margin={{
                left: 12,
                right: 12,
                top: 10,
                }}
            >
                <CartesianGrid vertical={false} />
                <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <defs>
                    <linearGradient id="fillTotalStaked" x1="0" y1="0" x2="0" y2="1">
                        <stop
                        offset="5%"
                        stopColor="var(--color-totalStaked)"
                        stopOpacity={0.8}
                        />
                        <stop
                        offset="95%"
                        stopColor="var(--color-totalStaked)"
                        stopOpacity={0.1}
                        />
                    </linearGradient>
                </defs>
                <Area
                dataKey="totalStaked"
                type="natural"
                fill="url(#fillTotalStaked)"
                fillOpacity={0.4}
                stroke="var(--color-totalStaked)"
                stackId="a"
                />
            </AreaChart>
        </ChartContainer>
    </div>
  )
}

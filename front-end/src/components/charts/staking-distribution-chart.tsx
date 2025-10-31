"use client"

import * as React from "react"
import { Pie, PieChart, Cell } from "recharts"
import { formatEther } from "viem";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const CHART_CONFIG = {
  userShares: {
    label: "Your Shares",
  },
  otherShares: {
    label: "Other Shares",
  },
}

export default function StakingDistributionChart({ userShares, totalShares }: { userShares: bigint, totalShares: bigint }) {
    const userSharesNum = parseFloat(formatEther(userShares));
    const totalSharesNum = parseFloat(formatEther(totalShares));

  const chartData = [
    { name: "userShares", value: userSharesNum, fill: "hsl(var(--primary))" },
    { name: "otherShares", value: totalSharesNum > userSharesNum ? totalSharesNum - userSharesNum : 0, fill: "hsl(var(--accent))" },
  ]
  const userPercentage = totalSharesNum > 0 ? ((userSharesNum / totalSharesNum) * 100).toFixed(2) : 0;

  return (
    <div className="relative h-[250px] w-full">
        <ChartContainer
            config={CHART_CONFIG}
            className="mx-auto aspect-square h-full"
        >
            <PieChart>
                <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius="60%"
                    strokeWidth={5}
                >
                    {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                </Pie>
            </PieChart>
        </ChartContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold font-code text-accent">
                {userPercentage}%
            </span>
            <span className="text-sm text-muted-foreground">
                Your Pool Share
            </span>
        </div>
    </div>
  )
}

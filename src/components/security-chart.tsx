"use client";

import { Bar, BarChart as RechartsBarChart, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { type: "Backend", implemented: 5, total: 5 },
  { type: "Frontend", implemented: 3, total: 3 },
];

const chartConfig = {
  implemented: {
    label: "Implemented",
    color: "hsl(var(--primary))",
  },
  total: {
    label: "Required",
    color: "hsl(var(--border))",
  }
}

export function SecurityChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
        <RechartsBarChart accessibilityLayer data={chartData} layout="vertical" margin={{ left: 10 }}>
            <YAxis
              dataKey="type"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              className="fill-muted-foreground"
            />
            <XAxis dataKey="total" type="number" hide />
            <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="total" fill="var(--color-total)" radius={5} stackId="a" />
            <Bar dataKey="implemented" fill="var(--color-implemented)" radius={5} stackId="a" />
        </RechartsBarChart>
    </ChartContainer>
  );
}

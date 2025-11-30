"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartConfig } from "@/components/ui/chart"

interface PriceEntry {
  price: string
  date: string
}

interface GameChartProps {
  price_history: PriceEntry[]
}

const chartConfig = {
  price: {
    label: "Price",
    color: "#ff7f0f", // Tailwind red-400
  },
} satisfies ChartConfig

export function GamePriceChart({ price_history }: GameChartProps) {
  const chartData = price_history.map((entry) => ({
    date: new Date(entry.date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    }),
    price: Number(entry.price.replace(/[^\d]/g, "")),
  }))

  return (
    <ChartContainer config={chartConfig} className="w-full mt-8">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <XAxis dataKey="date" stroke="#e5e7eb" />
          <YAxis stroke="#e5e7eb" />
          <Tooltip />
          <Bar dataKey="price" fill="var(--color-price)" radius={4} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}

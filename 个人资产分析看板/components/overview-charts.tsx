"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { financeData } from "@/lib/data";
import { Card, CardTitle } from "@/components/ui/card";

const colors = ["#3b82f6", "#10b981", "#f59e0b"];

export default function OverviewCharts() {
  const latest = financeData.historical_trend[financeData.historical_trend.length - 1];
  const pieData = [
    { name: "现金", value: latest.cash },
    { name: "储蓄", value: latest.savings },
    { name: "投资", value: latest.investments }
  ];

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      <Card className="xl:col-span-2">
        <CardTitle>资产走势</CardTitle>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={financeData.historical_trend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="date" stroke="#a1a1aa" />
              <YAxis stroke="#a1a1aa" />
              <Tooltip />
              <Area type="monotone" dataKey="cash" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.45} />
              <Area type="monotone" dataKey="savings" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.45} />
              <Area
                type="monotone"
                dataKey="investments"
                stackId="1"
                stroke="#f59e0b"
                fill="#f59e0b"
                fillOpacity={0.45}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card>
        <CardTitle>资产分布</CardTitle>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie innerRadius={65} outerRadius={95} data={pieData} dataKey="value" nameKey="name">
                {pieData.map((entry, i) => (
                  <Cell key={entry.name} fill={colors[i % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

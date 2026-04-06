"use client";

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { financeData } from "@/lib/data";

export default function InvestmentBreakdownChart() {
  const chartData = financeData.investment_details.a_shares.map((item) => ({
    broker: item.broker,
    股票市值: item.market_value,
    可用余额: item.cash_balance
  }));

  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis dataKey="broker" stroke="#a1a1aa" />
          <YAxis stroke="#a1a1aa" />
          <Tooltip />
          <Legend />
          <Bar dataKey="股票市值" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          <Bar dataKey="可用余额" fill="#10b981" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

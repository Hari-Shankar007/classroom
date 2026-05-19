"use client";

import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { attendanceTrend, ratingTrend } from "@/lib/demo-data";

export function AttendanceChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={attendanceTrend}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="attendance" stroke="#2f6f4e" fill="#2f6f4e" fillOpacity={0.18} />
        <Area type="monotone" dataKey="homework" stroke="#c49a32" fill="#c49a32" fillOpacity={0.14} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function RatingChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={ratingTrend}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
        <XAxis dataKey="month" />
        <YAxis domain={["dataMin - 50", "dataMax + 50"]} />
        <Tooltip />
        <Line type="monotone" dataKey="rating" stroke="#2f6f4e" strokeWidth={3} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

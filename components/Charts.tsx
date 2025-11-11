"use client";
import { RunnerData } from "@/lib/parseCSV";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts";

interface Props {
  data: RunnerData[];
}

export default function Charts({ data }: Props) {
  if (!data.length) return <p>No data to display.</p>;

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-2">Miles Over Time</h2>
      <LineChart width={600} height={300} data={data}>
        <Line type="monotone" dataKey="miles" stroke="#2563eb" />
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
      </LineChart>
    </div>
  );
}

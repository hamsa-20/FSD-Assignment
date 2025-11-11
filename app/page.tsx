"use client";
import { useState } from "react";
import FileUploader from "@/components/FileUploader";
import Charts from "@/components/Charts";
import MetricsCard from "@/components/MetricsCard";
import { RunnerData } from "@/lib/parseCSV";

export default function HomePage() {
  const [data, setData] = useState<RunnerData[]>([]);
  const [selectedPerson, setSelectedPerson] = useState<string>("All");

  // Get unique list of people
  const people = Array.from(new Set(data.map((d) => d.person)));

  // Filter data based on selection
  const filteredData =
    selectedPerson === "All"
      ? data
      : data.filter((d) => d.person === selectedPerson);

  return (
    <main className="flex flex-col items-center p-6 gap-6">
      <h1 className="text-3xl font-bold">CSV Runner Dashboard</h1>

      <FileUploader onUpload={setData} />

      {data.length > 0 && (
        <>
          {/* Dropdown for selecting person */}
          <div className="flex items-center gap-2">
  <label className="font-medium">Filter by Person:</label>
  <select
    value={selectedPerson}
    onChange={(e) => setSelectedPerson(e.target.value)}
    className="border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    <option value="All">All</option>
    {people.map((p) => (
      <option key={p} value={p}>
        {p}
      </option>
    ))}
  </select>
</div>


          <MetricsCard data={filteredData} />
          <Charts data={filteredData} />
        </>
      )}
    </main>
  );
}

import { RunnerData } from "@/lib/parseCSV";

export default function MetricsCard({ data }: { data: RunnerData[] }) {
  if (!data.length) return null;

  const miles = data.map((d) => d.miles);
  const avg = (miles.reduce((a, b) => a + b, 0) / miles.length).toFixed(2);
  const min = Math.min(...miles);
  const max = Math.max(...miles);

  return (
    <div className="grid grid-cols-3 gap-4 mt-4">
      <div className="p-4 bg-blue-100 rounded-lg">
        <h3 className="font-semibold">Average Miles</h3>
        <p>{avg}</p>
      </div>
      <div className="p-4 bg-green-100 rounded-lg">
        <h3 className="font-semibold">Min Miles</h3>
        <p>{min}</p>
      </div>
      <div className="p-4 bg-yellow-100 rounded-lg">
        <h3 className="font-semibold">Max Miles</h3>
        <p>{max}</p>
      </div>
    </div>
  );
}

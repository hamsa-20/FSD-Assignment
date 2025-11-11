"use client";
import { useState, useRef } from "react";
import { parseCSV, RunnerData } from "@/lib/parseCSV";
import { Button } from "@/components/ui/button";

interface Props {
  onUpload: (data: RunnerData[]) => void;
}

export default function FileUploader({ onUpload }: Props) {
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("No file chosen");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);

    try {
      const data = await parseCSV(file);
      onUpload(data);
      setError(null);
    } catch (err: any) {
      setError(err);
      onUpload([]); // reset data
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center gap-3 p-4 border rounded-lg bg-white shadow-sm w-[320px]">
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="hidden"
      />
      <p className="text-sm text-gray-600">Choose File: {fileName}</p>
      <Button onClick={handleUploadClick}>Upload CSV</Button>
      {error && <p className="text-red-600 text-sm">{error}</p>}
    </div>
  );
}

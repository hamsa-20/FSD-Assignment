import Papa from "papaparse";

export interface RunnerData {
  date: string;
  person: string;
  miles: number;
}

export const parseCSV = (file: File): Promise<RunnerData[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const data = result.data as RunnerData[];
        const isValid = data.every(
          (row) =>
            row.date &&
            row.person &&
            !isNaN(parseFloat(row.miles as unknown as string))
        );
        if (!isValid) return reject("Invalid CSV format.");
        resolve(data.map((d) => ({ ...d, miles: parseFloat(d.miles as any) })));
      },
      error: (err) => reject(err.message),
    });
  });
};

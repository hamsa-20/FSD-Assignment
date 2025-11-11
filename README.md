# 🏃‍♀️ CSV Runner Dashboard

A web dashboard built using **Next.js + shadcn/ui + Recharts** that allows users to upload a CSV file (`date`, `person`, `miles`) and visualize running metrics and trends — both overall and per-person.

---

## 🚀 Project Overview
This project is developed for the **FSD Intern Assignment**.  
It fulfills the following requirements:
- Upload and parse CSV files
- Validate headers and data types
- Visualize overall and per-person data
- Display metrics (Average, Min, Max)
- Handle invalid CSV errors gracefully

---

## 🧠 Assumptions
- The CSV file must include **three headers**: `date`, `person`, `miles`
- Dates are in `YYYY-MM-DD` format
- Miles values are numeric (float or integer)
- Empty rows or unrelated columns are ignored

---

## 🧩 Prerequisites
- **Node.js** ≥ 18  
- **npm** ≥ 9  
- Internet connection (for Google Fonts and CDN if used)

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository
```bash
git clone https://github.com/<your-username>/csv-runner-dashboard.git
cd csv-runner-dashboard
2️⃣ Install Dependencies
bash
Copy code
npm install
3️⃣ Run in Development
bash
Copy code
npm run dev
Open your browser at:
👉 http://localhost:3000

4️⃣ Run Production Build
bash
Copy code
npm run build
npm run start
🧾 Sample CSV
You can use this sample file to test:

csv
Copy code
date,person,miles
2025-01-01,Alice,5.2
2025-01-02,Bob,3.8
2025-01-03,Alice,6.0
2025-01-03,Bob,4.1
Upload it through the “Upload CSV” button in the app.

📊 Features
📁 Upload CSV file directly from UI

✅ Validate file headers and data

📈 Dynamic charts using Recharts

👥 Per-person and overall data filtering

📊 Metrics: Average, Min, Max

⚠️ Error handling for invalid input

🎨 Modern UI using shadcn/ui and Tailwind CSS

🏗️ Folder Structure
java
Copy code
csv-runner-dashboard/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── FileUploader.tsx
│   ├── MetricsCard.tsx
│   ├── Charts.tsx
├── lib/
│   └── parseCSV.ts
├── public/
│   └── sample.csv
├── package.json
└── README.md
🧩 Architecture Notes
Frontend Framework: Next.js (App Router)

UI Components: shadcn/ui

Styling: Tailwind CSS

Data Visualization: Recharts

CSV Parsing: PapaParse

State Management: React Hooks (useState)

🧮 Metrics Calculation
Metrics are computed dynamically from uploaded data:

Average Miles: (Sum of miles) / (Number of records)

Minimum Miles: Math.min(miles[])

Maximum Miles: Math.max(miles[])

⚙️ Data Flow
User uploads CSV → handled by FileUploader.tsx

File is parsed via PapaParse → parseCSV.ts

Validated data is passed to page.tsx

Metrics and charts are displayed via MetricsCard.tsx and Charts.tsx

🧩 Accessibility & UI Considerations
Keyboard and screen-reader accessible

Clear labels for all inputs

High color contrast for readability

Responsive layout for all screen sizes

🧱 Known Limitations
Currently only supports .csv format

Requires correctly formatted headers

Data not persisted (in-memory only)




import "./globals.css";

export const metadata = {
  title: "CSV Runner Dashboard",
  description: "Upload CSV files and visualize running data with charts and metrics.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}

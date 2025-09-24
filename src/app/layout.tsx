import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Smart Farming Hub",
  description: "Explore innovative technologies transforming modern agriculture.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Navbar />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}

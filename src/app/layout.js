import { Sora, Instrument_Sans, Red_Hat_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Homepage/Navbar";
import Footer from "@/components/Homepage/Footer";

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-sora",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
});

const redHatMono = Red_Hat_Mono({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-red-hat-mono",
});

export const metadata = {
  title: "CarePlus — Your Health, Our Priority",
  description:
    "Find trusted, board-certified doctors and book your medical appointments effortlessly with CarePlus.",
};

export default function RootLayout({ children }) {
  return (
    <html
      data-theme="light"
      lang="en"
      className={`${sora.variable} ${instrumentSans.variable} ${redHatMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

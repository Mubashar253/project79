import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Mubashar Hassan - International Portfolio",
  description: "VIP & International Professional Website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white">
        {/* 🔹 Navbar */}
        <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-lg shadow-md z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
            {/* Logo */}
            <h1 className="text-2xl font-extrabold text-cyan-400">Mubashar Hassan</h1>

            {/* Links */}
            <div className="flex gap-8 text-lg">
              <Link href="#home" className="hover:text-cyan-400">Home</Link>
              <Link href="#about" className="hover:text-cyan-400">About</Link>
              <Link href="#services" className="hover:text-cyan-400">Services</Link>
              <Link href="#portfolio" className="hover:text-cyan-400">Portfolio</Link>
              <Link href="#contact" className="hover:text-cyan-400">Contact</Link>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="pt-24">{children}</main>
      </body>
    </html>
  );
}

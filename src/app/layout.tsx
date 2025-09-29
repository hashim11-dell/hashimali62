import "./globals.css";

export const metadata = {
  title: "School Website",
  description: "Simple School Website using Next.js 15 + Tailwind",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">🏫 My School</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>

        {/* Main Content */}
        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white text-center p-4 mt-6">
          <p>© 2025 My School. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}

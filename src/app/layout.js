import "./globals.css";

export const metadata = {
  title: "Logan Pak – Portfolio",
  description: "Resume, portfolio, and projects",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-neutral-100">{children}</body>
    </html>
  );
}

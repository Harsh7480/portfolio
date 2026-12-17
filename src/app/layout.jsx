import "./globals.css";

export const metadata = {
  title: "My Portfolio",
  description: "Harsh Jaiswal — Full Stack Developer Portfolio",
  icons: {
    icon: "/fav.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-zinc-950 text-zinc-50 antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}

import "@fontsource-variable/dm-sans";
import "@fontsource-variable/caveat";
import "./globals.scss";

export const metadata = {
  title: "Chirag Gohil | Full-stack Engineer",
  description: "Mumbai-based software engineer at JPMorganChase building trading tools, monitoring dashboards and Python services.",
  icons: { icon: "/mark.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const root = document.documentElement;
            const design = location.pathname.startsWith("/designs/") ? location.pathname.split("/")[2] : "studio";
            root.dataset.themeKey = "portfolio-theme-" + design;
            root.dataset.theme = localStorage.getItem(root.dataset.themeKey) || "";
          } catch {}
        ` }} />
        {children}
      </body>
    </html>
  );
}

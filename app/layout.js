import "@fontsource-variable/dm-sans";
import "./globals.scss";

export const metadata = {
  title: "Chirag Gohil | Full-stack Engineer",
  description: "Software engineer at JPMorganChase building trading tools, monitoring dashboards and Python services.",
  icons: { icon: "/mark.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script>
          {`
            try {
              const theme = localStorage.getItem("portfolio-theme");
              if (theme === "light" || theme === "dark") {
                document.documentElement.dataset.theme = theme;
              }
            } catch {}
          `}
        </script>
        {children}
      </body>
    </html>
  );
}

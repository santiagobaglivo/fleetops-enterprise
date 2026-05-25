import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FleetOps · Plataforma enterprise de gestión de flotas",
  description:
    "SaaS B2B premium para operaciones de flota, ciclo de vida de conductores, finanzas e inteligencia operativa.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning className={inter.variable}>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              className:
                "!bg-card !text-card-foreground !border-border !shadow-glow",
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Space_Grotesk } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "BetaPID – IoT Hardware & PID Controllers",
    template: "%s | BetaPID",
  },
  description:
    "Your one-stop shop for IoT hardware, PID controllers, and automation components in Bangladesh.",
  keywords: [
    "PID controller",
    "IoT hardware",
    "Arduino",
    "ESP32",
    "Bangladesh",
    "automation",
  ],
  openGraph: {
    title: "BetaPID",
    description:
      "IoT hardware and automation components for engineers.",
    url: "https://betapid.com",
    siteName: "BetaPID",
    locale: "en_BD",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>

      <body
        className={`${geist.variable} ${spaceGrotesk.variable} bg-gray-50 text-gray-900 flex flex-col min-h-screen`}
      >
        {children}

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: "10px",
              fontSize: "14px",
            },
          }}
        />
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Cabin Crew Day, Shiksha! ✈️💙",
  description: "A special digital cabin tribute to Shiksha Thapa on International Cabin Crew Day. Thank you for making every flight of my life so beautiful!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* Fixed Ambient Sky Backdrop */}
        <div className="sky-container">
          <div className="sky-stars"></div>
          <div className="cloud cloud-1"></div>
          <div className="cloud cloud-2"></div>
          <div className="cloud cloud-3"></div>
        </div>
        
        {/* Main Application Content */}
        {children}
      </body>
    </html>
  );
}

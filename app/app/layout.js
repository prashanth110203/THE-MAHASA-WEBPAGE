import "./globals.css";
import ConditionalLayout from "../components/ConditionalLayout";
import Link from "next/link";

export const metadata = {
  title: "THE MAHASA | Portfolio",
  description: "Minimalist portfolio for THE MAHASA",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Mobile Header */}
        <header className="mobileHeader">
          <Link href="/" className="logoWrapper">
            <div style={{ position: "relative", width: "100%", height: "100%" }}>
              <img 
                src="/logo.png" 
                alt="THE MAHASA" 
                className="framerImage"
              />
            </div>
          </Link>
          <div className="hamburgerMenu">
            <div className="hamburgerBar"></div>
            <div className="hamburgerBar"></div>
            <div className="hamburgerBar"></div>
          </div>
        </header>

        <ConditionalLayout>
          {children}
        </ConditionalLayout>
      </body>
    </html>
  );
}

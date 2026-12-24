import "./globals.css";
import { APP_NAME } from "./config";

export const metadata = {
  title: APP_NAME,
  description: "An escape room for the TV",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0f14",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

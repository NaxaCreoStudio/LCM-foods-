import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "LCM — The Goodness in Every Grain", description: "Explore LCM Atta, Besan and Maida.", keywords: ["LCM","atta","besan","maida","flour"] };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

import type { Metadata } from "next";
import "./globals.css";
import "./quest.css";
import "./pixel.css";
import "./paths.css";
import "./world.css";
import "./endgame.css";
import "./interface32.css";
import "./legacy34.css";
import "./village.css";
import "./legacy343.css";
import "./studio.css";
import "./polish.css";
import "./combat35.css";
import "./motion37.css";
import "./interface38.css";
import "./fixes381.css";
import "./atlas40.css";
import "./paths42.css";
import "./academy.css";

export const metadata: Metadata = {
  title: "Slime Eater RPG — Endless Adventure",
  description:
    "เกม RPG ผจญภัย 3 มิติ สวมบทสไลม์ผู้กลืนกิน เลือกเส้นทาง สร้างคอมโบ ขโมยพลัง และวิวัฒนาการใน 6 เขต หรือไต่ชั้นไม่จำกัดใน Endless",
  metadataBase: new URL("https://slime-eater-rpg.pittawat123-com.chatgpt.site"),
  openGraph: {
    title: "Slime Eater RPG — Endless Adventure",
    description: "เลือกเส้นทาง สร้างคอมโบ กลืนกินศัตรู และวิวัฒนาการใน 6 เขต หรือไต่ชั้นไม่จำกัดใน Endless",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Slime Eater RPG 1.0 Beta" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Slime Eater RPG — Endless Adventure",
    description: "เกม RPG roguelite ของเมือกผู้หิวโหย",
    images: ["/og.png"],
  },
  icons: {
    icon: "/mini/g0.webp",
    shortcut: "/mini/g0.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}

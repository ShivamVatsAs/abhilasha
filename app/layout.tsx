import type { Metadata } from "next";
import { Dancing_Script, Playfair_Display } from "next/font/google";
import "./globals.css";

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "For You, Abhilasha 🌻",
  description: "A little something to bring a smile to your face",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dancingScript.variable} ${playfairDisplay.variable}`}
      >
        <div className="shimmer-bg" />
        <FloatingHearts />
        {children}
      </body>
    </html>
  );
}

function FloatingHearts() {
  const items = [
    { emoji: "💛", left: "5%", delay: "0s", duration: "12s", size: "1.4rem" },
    { emoji: "🌻", left: "10%", delay: "2s", duration: "15s", size: "1.6rem" },
    { emoji: "💕", left: "18%", delay: "4s", duration: "13s", size: "1.2rem" },
    { emoji: "💛", left: "25%", delay: "1s", duration: "11s", size: "1.5rem" },
    { emoji: "❤️", left: "33%", delay: "5s", duration: "14s", size: "1.3rem" },
    { emoji: "🌻", left: "40%", delay: "3s", duration: "16s", size: "1.8rem" },
    { emoji: "💖", left: "48%", delay: "6s", duration: "12s", size: "1.1rem" },
    { emoji: "💛", left: "55%", delay: "0.5s", duration: "13s", size: "1.4rem" },
    { emoji: "🌻", left: "62%", delay: "7s", duration: "15s", size: "1.5rem" },
    { emoji: "💕", left: "70%", delay: "2.5s", duration: "11s", size: "1.2rem" },
    { emoji: "❤️", left: "78%", delay: "4.5s", duration: "14s", size: "1.6rem" },
    { emoji: "💛", left: "85%", delay: "1.5s", duration: "12s", size: "1.3rem" },
    { emoji: "🌻", left: "92%", delay: "6.5s", duration: "16s", size: "1.7rem" },
    { emoji: "💖", left: "15%", delay: "8s", duration: "13s", size: "1.1rem" },
    { emoji: "💛", left: "50%", delay: "9s", duration: "14s", size: "1.5rem" },
    { emoji: "🌻", left: "75%", delay: "3.5s", duration: "15s", size: "1.4rem" },
    { emoji: "❤️", left: "30%", delay: "10s", duration: "12s", size: "1.2rem" },
    { emoji: "💕", left: "60%", delay: "7.5s", duration: "11s", size: "1.3rem" },
  ];

  return (
    <div className="floating-hearts">
      {items.map((item, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: item.left,
            animationDelay: item.delay,
            animationDuration: item.duration,
            fontSize: item.size,
          }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
}

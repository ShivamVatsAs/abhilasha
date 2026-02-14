"use client";

import Link from "next/link";

export default function WelcomePage() {
  return (
    <main className="page-container" style={{ gap: "2rem" }}>
      {/* Sparkles */}
      <Sparkles />

      {/* Sunflower Emoji Accent */}
      <div className="fade-in" style={{ fontSize: "4rem" }}>
        🌻
      </div>

      {/* Main Greeting */}
      <h1
        className="heading-cursive fade-in fade-in-delay-1"
        style={{ fontSize: "4.5rem" }}
      >
        Hey, Abhilasha
      </h1>

      <hr className="golden-divider fade-in fade-in-delay-2" />

      {/* Message */}
      <p className="text-warm fade-in fade-in-delay-2" style={{ maxWidth: "550px" }}>
        I made this little corner of the internet just for you.
        <br />
        Because some feelings are too big for texts, and some people are too special for ordinary words.
      </p>

      <p
        className="fade-in fade-in-delay-3"
        style={{
          fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
          fontSize: "1.4rem",
          color: "var(--gold-light)",
          marginTop: "0.5rem",
        }}
      >
        Take a deep breath, and let me walk you through...
      </p>

      {/* Heart */}
      <div
        className="fade-in fade-in-delay-4"
        style={{ fontSize: "2.5rem", margin: "0.5rem 0" }}
      >
        <span className="heartbeat">💛</span>
      </div>

      {/* Navigate */}
      <Link href="/you-are-beautiful" className="nav-btn fade-in fade-in-delay-5">
        Let&apos;s Begin 🌻
      </Link>
    </main>
  );
}

function Sparkles() {
  const sparkles = Array.from({ length: 25 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${2 + Math.random() * 3}s`,
    size: `${2 + Math.random() * 4}px`,
  }));

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      {sparkles.map((s, i) => (
        <span
          key={i}
          className="sparkle"
          style={{
            left: s.left,
            top: s.top,
            animationDelay: s.delay,
            animationDuration: s.duration,
            width: s.size,
            height: s.size,
          }}
        />
      ))}
    </div>
  );
}

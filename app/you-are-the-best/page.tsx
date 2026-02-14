"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function YouAreTheBestPage() {
    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setShowConfetti(true), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <main className="page-container" style={{ gap: "2rem" }}>
            {/* Celebration confetti */}
            {showConfetti && <Confetti />}

            {/* Big Sunflower */}
            <div
                className="fade-in"
                style={{
                    fontSize: "5rem",
                    filter: "drop-shadow(0 0 30px rgba(244,169,0,0.5))",
                }}
            >
                <span className="gentle-pulse" style={{ display: "inline-block" }}>
                    🌻
                </span>
            </div>

            <h1
                className="heading-cursive fade-in fade-in-delay-1"
                style={{ fontSize: "3.8rem" }}
            >
                You Are The Best
            </h1>

            <hr className="golden-divider fade-in fade-in-delay-2" />

            <div
                className="glow-card fade-in fade-in-delay-2"
                style={{ maxWidth: "620px" }}
            >
                <p className="text-warm" style={{ marginBottom: "1.3rem" }}>
                    Abhilasha, I mean it when I say —{" "}
                    <span style={{ color: "var(--gold)", fontWeight: 700, fontSize: "1.25rem" }}>
                        you are the best thing in my life.
                    </span>
                </p>
                <p className="text-warm" style={{ marginBottom: "1.3rem" }}>
                    Since August 2024, you&apos;ve been this beautiful, vibrant presence —
                    like a sunflower that lights up everything around it. Even when things
                    got quiet between us, you never left my thoughts.
                </p>
                <p className="text-warm" style={{ marginBottom: "1.3rem" }}>
                    You are{" "}
                    <span style={{ color: "var(--pink)" }}>strong</span>,{" "}
                    <span style={{ color: "var(--gold-light)" }}>beautiful</span>,{" "}
                    <span style={{ color: "var(--pink-light)" }}>kind</span>, and{" "}
                    <span style={{ color: "var(--gold)" }}>amazing</span>{" "}
                    — and the world is so much better because you&apos;re in it.
                </p>
                <p className="text-warm" style={{ marginBottom: "1.3rem" }}>
                    I don&apos;t need you to be perfect. I just need you to be{" "}
                    <span style={{ color: "var(--gold)", fontStyle: "italic" }}>you</span>.
                    That&apos;s always been more than enough.
                </p>

                <div
                    style={{
                        marginTop: "1.5rem",
                        padding: "1.5rem",
                        borderRadius: "16px",
                        background: "linear-gradient(135deg, rgba(244,169,0,0.1), rgba(255,107,157,0.08))",
                        border: "1px solid rgba(244,169,0,0.2)",
                    }}
                >
                    <p
                        style={{
                            fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                            fontSize: "1.6rem",
                            color: "var(--gold)",
                            lineHeight: 1.6,
                            textAlign: "center",
                        }}
                    >
                        &ldquo;Keep your face always toward the sunshine, and shadows will
                        fall behind you.&rdquo;
                    </p>
                    <p
                        style={{
                            fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                            fontSize: "1.1rem",
                            color: "var(--gold-light)",
                            textAlign: "right",
                            marginTop: "0.5rem",
                        }}
                    >
                        — Walt Whitman
                    </p>
                </div>
            </div>

            {/* Forever message */}
            <p
                className="fade-in fade-in-delay-4"
                style={{
                    fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                    fontSize: "1.6rem",
                    color: "var(--pink)",
                    marginTop: "0.5rem",
                }}
            >
                Smile, because you deserve it 🌻💛
            </p>

            <div
                className="fade-in fade-in-delay-5"
                style={{
                    display: "flex",
                    gap: "1rem",
                    flexWrap: "wrap",
                    justifyContent: "center",
                }}
            >
                <Link
                    href="/i-understand"
                    className="nav-btn"
                    style={{
                        background: "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
                        color: "var(--gold-light)",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                        fontSize: "1.1rem",
                        padding: "0.8rem 1.8rem",
                    }}
                >
                    ← Back
                </Link>
                <Link href="/" className="nav-btn">
                    Start Over 🌻
                </Link>
            </div>
        </main>
    );
}

function Confetti() {
    const pieces = Array.from({ length: 40 }, (_, i) => ({
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 2}s`,
        duration: `${3 + Math.random() * 4}s`,
        emoji: ["🌻", "💛", "✨", "💖", "🌸", "⭐"][Math.floor(Math.random() * 6)],
        size: `${1 + Math.random() * 1.5}rem`,
    }));

    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                pointerEvents: "none",
                zIndex: 2,
                overflow: "hidden",
            }}
        >
            {pieces.map((p, i) => (
                <span
                    key={i}
                    className="heart"
                    style={{
                        left: p.left,
                        animationDelay: p.delay,
                        animationDuration: p.duration,
                        fontSize: p.size,
                    }}
                >
                    {p.emoji}
                </span>
            ))}
        </div>
    );
}

"use client";

import Link from "next/link";

export default function YouAreBeautifulPage() {
    return (
        <main className="page-container" style={{ gap: "2rem" }}>
            {/* CSS Sunflower */}
            <div className="fade-in" style={{ position: "relative" }}>
                <CssSunflower />
            </div>

            <h1
                className="heading-cursive fade-in fade-in-delay-1"
                style={{ fontSize: "3.5rem" }}
            >
                You Are Beautiful
            </h1>

            <hr className="golden-divider fade-in fade-in-delay-2" />

            <div className="glow-card fade-in fade-in-delay-2" style={{ maxWidth: "600px" }}>
                <p className="text-warm" style={{ marginBottom: "1.2rem" }}>
                    Abhilasha, you are like a sunflower — you bring warmth and light
                    everywhere you go, even when you don&apos;t realise it.
                </p>
                <p className="text-warm" style={{ marginBottom: "1.2rem" }}>
                    Your smile can brighten the cloudiest days. Your strength is something
                    I truly admire. And your beauty? It&apos;s not just on the outside — it
                    shines from deep within your heart.
                </p>
                <p
                    style={{
                        fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                        fontSize: "1.5rem",
                        color: "var(--gold)",
                        marginTop: "1rem",
                    }}
                >
                    &ldquo;Like a sunflower, you stand tall and find the light even in
                    the darkest times.&rdquo; 🌻
                </p>
            </div>

            <div className="fade-in fade-in-delay-4" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
                <Link href="/" className="nav-btn" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))", color: "var(--gold-light)", boxShadow: "0 4px 20px rgba(0,0,0,0.2)", fontSize: "1.1rem", padding: "0.8rem 1.8rem" }}>
                    ← Back
                </Link>
                <Link href="/quotes" className="nav-btn fade-in fade-in-delay-4">
                    Read Some Quotes ✨
                </Link>
            </div>
        </main>
    );
}

function CssSunflower() {
    return (
        <div
            className="gentle-pulse"
            style={{
                width: "160px",
                height: "160px",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            {/* Petals */}
            {Array.from({ length: 12 }).map((_, i) => (
                <div
                    key={i}
                    style={{
                        position: "absolute",
                        width: "40px",
                        height: "70px",
                        background: `linear-gradient(to top, #F4A900, #FFD54F)`,
                        borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                        transformOrigin: "center bottom",
                        transform: `rotate(${i * 30}deg) translateY(-35px)`,
                        opacity: 0.9,
                        filter: "drop-shadow(0 0 6px rgba(244, 169, 0, 0.4))",
                    }}
                />
            ))}
            {/* Center */}
            <div
                style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, #5D4037 0%, #3E2723 70%)",
                    boxShadow: "0 0 20px rgba(244, 169, 0, 0.3), inset 0 0 10px rgba(0,0,0,0.3)",
                    zIndex: 1,
                }}
            />
        </div>
    );
}

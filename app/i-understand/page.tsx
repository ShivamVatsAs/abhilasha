"use client";

import Link from "next/link";

export default function IUnderstandPage() {
    return (
        <main className="page-container" style={{ gap: "2rem" }}>
            {/* Emoji accent */}
            <div className="fade-in" style={{ fontSize: "3.5rem" }}>
                🤍
            </div>

            <h1
                className="heading-cursive fade-in fade-in-delay-1"
                style={{ fontSize: "3.2rem" }}
            >
                I Understand You
            </h1>

            <hr className="golden-divider fade-in fade-in-delay-2" />

            <div
                className="glow-card fade-in fade-in-delay-2"
                style={{ maxWidth: "620px", textAlign: "left" }}
            >
                <p className="text-warm" style={{ marginBottom: "1.3rem" }}>
                    Hey Abhilasha,
                </p>
                <p className="text-warm" style={{ marginBottom: "1.3rem" }}>
                    I know I haven&apos;t always been the best at understanding you.
                    Sometimes I failed to read between the lines, sometimes I couldn&apos;t see
                    what you were really feeling. And I&apos;m sorry for that.
                </p>
                <p className="text-warm" style={{ marginBottom: "1.3rem" }}>
                    I know you&apos;ve been upset with me, and I get it — you have every
                    right to feel the way you feel. I&apos;m not here to argue or make
                    excuses. I just want you to know that{" "}
                    <span style={{ color: "var(--gold)", fontWeight: 600 }}>
                        I&apos;m trying. Every single day.
                    </span>
                </p>
                <p className="text-warm" style={{ marginBottom: "1.3rem" }}>
                    When you yell at me, I don&apos;t mind it — because behind those words,
                    I know there&apos;s someone who cares enough to be frustrated. And that
                    means the world to me.
                </p>
                <p className="text-warm" style={{ marginBottom: "1.3rem" }}>
                    Even when we barely talked for days, you were still on my mind. And when
                    we came back into each other&apos;s lives, it felt like the universe was
                    reminding me —{" "}
                    <span style={{ color: "var(--pink)", fontStyle: "italic" }}>
                        some connections are meant to stay.
                    </span>
                </p>
                <p
                    style={{
                        fontFamily: "var(--font-dancing), 'Dancing Script', cursive",
                        fontSize: "1.4rem",
                        color: "var(--gold)",
                        textAlign: "center",
                        marginTop: "1.5rem",
                    }}
                >
                    I may not be perfect, but I promise — I&apos;ll never stop trying to
                    understand you. 💛
                </p>
            </div>

            <div
                className="fade-in fade-in-delay-4"
                style={{
                    display: "flex",
                    gap: "1rem",
                    flexWrap: "wrap",
                    justifyContent: "center",
                }}
            >
                <Link
                    href="/quotes"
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
                <Link href="/you-are-the-best" className="nav-btn">
                    One Last Thing 🌻
                </Link>
            </div>
        </main>
    );
}

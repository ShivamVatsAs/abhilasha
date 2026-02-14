"use client";

import Link from "next/link";

const quotes = [
    {
        text: "She was a wildflower in a field of roses, and she was beautiful because she grew where she wanted to, not where she was told.",
        author: "— Adrian Michael",
    },
    {
        text: "The most beautiful people we have known are those who have known defeat, known suffering, known struggle, known loss, and have found their way out of the depths.",
        author: "— Elisabeth Kübler-Ross",
    },
    {
        text: "She remembered who she was and the game changed.",
        author: "— Lalah Delia",
    },
    {
        text: "You are allowed to be both a masterpiece and a work in progress simultaneously.",
        author: "— Sophia Bush",
    },
    {
        text: "The world needs more people who have come alive. The world needs you — exactly as you are.",
        author: "— Howard Thurman",
    },
];

export default function QuotesPage() {
    return (
        <main className="page-container" style={{ gap: "1.5rem", paddingTop: "3rem", paddingBottom: "3rem" }}>
            <div className="fade-in" style={{ fontSize: "3rem" }}>
                ✨
            </div>

            <h1
                className="heading-cursive fade-in fade-in-delay-1"
                style={{ fontSize: "3.2rem" }}
            >
                Words That Shine
            </h1>

            <p className="text-warm fade-in fade-in-delay-1" style={{ marginBottom: "0.5rem" }}>
                Some words just hit different... These reminded me of you 🌻
            </p>

            <hr className="golden-divider fade-in fade-in-delay-2" />

            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.5rem",
                    maxWidth: "650px",
                    width: "100%",
                }}
            >
                {quotes.map((q, i) => (
                    <div
                        key={i}
                        className={`quote-card fade-in fade-in-delay-${Math.min(i + 2, 6)}`}
                    >
                        <span className="quote-mark">&ldquo;</span>
                        <p className="quote-text">{q.text}</p>
                        <p className="quote-author">{q.author}</p>
                    </div>
                ))}
            </div>

            <div
                className="fade-in fade-in-delay-6"
                style={{
                    marginTop: "1rem",
                    display: "flex",
                    gap: "1rem",
                    flexWrap: "wrap",
                    justifyContent: "center",
                }}
            >
                <Link
                    href="/you-are-beautiful"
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
                <Link href="/i-understand" className="nav-btn">
                    I Want to Say Something 💛
                </Link>
            </div>
        </main>
    );
}

"use client";

import { useState } from "react";

/**
 * OrderForm innehåller formuläret där användaren anger parametrar för sin
 * research. Vid inskick anropas API‑routen och resultatet returneras
 * via en callback. Detta gör att komponenten är återanvändbar och
 * separerad från sidlogik.
 */
export default function OrderForm({ onReport }: { onReport: (report: string) => void }) {
  const [topic, setTopic] = useState("");
  const [questions, setQuestions] = useState("");
  const [audience, setAudience] = useState("");
  const [length, setLength] = useState("");
  const [geography, setGeography] = useState("");
  const [exclude, setExclude] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, questions, audience, length, geography, exclude }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Okänt fel");
      }
      const data = await res.json();
      onReport(data.report as string);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Ett okänt fel inträffade");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="order-form" style={{ padding: "3rem 1rem", backgroundColor: "#ffffff" }}>
      <h2
        style={{
          fontSize: "2rem",
          fontWeight: 700,
          textAlign: "center",
          marginBottom: "2rem",
        }}
      >
        Skapa din rapport
      </h2>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          Huvudämne *
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
            style={{ padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          Frågor att besvara (komma‑separerade)
          <textarea
            value={questions}
            onChange={(e) => setQuestions(e.target.value)}
            rows={3}
            style={{ padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }}
          ></textarea>
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          Målgrupp (valfritt)
          <input
            type="text"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            style={{ padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          Rapportlängd (kort, medellång, lång)
          <input
            type="text"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            style={{ padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          Geografiskt fokus (valfritt)
          <input
            type="text"
            value={geography}
            onChange={(e) => setGeography(e.target.value)}
            style={{ padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }}
          />
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          Uteslut (valfritt, komma‑separerade)
          <textarea
            value={exclude}
            onChange={(e) => setExclude(e.target.value)}
            rows={2}
            style={{ padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }}
          ></textarea>
        </label>
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#0070f3",
            color: "#ffffff",
            border: "none",
            borderRadius: "4px",
            fontWeight: 600,
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Genererar..." : "Skapa rapport"}
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </section>
  );
}
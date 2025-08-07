"use client";

import { useState } from "react";

/**
 * Startsidan för ZelloResearch. Denna sida innehåller ett formulär
 * där användaren kan beskriva sitt research‑uppdrag och få en
 * automatiskt genererad rapport i retur. När formuläret skickas
 * anropas vår API‑route på servern som i sin tur använder Gemini för
 * att producera en strukturerad rapport på svenska.
 */
export default function Home() {
  const [topic, setTopic] = useState("");
  const [questions, setQuestions] = useState("");
  const [audience, setAudience] = useState("");
  const [length, setLength] = useState("");
  const [geography, setGeography] = useState("");
  const [exclude, setExclude] = useState("");
  const [report, setReport] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setReport(null);
    try {
      const res = await fetch("/api/generate-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          questions,
          audience,
          length,
          geography,
          exclude,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Okänt fel");
      }
      const data = await res.json();
      setReport(data.report as string);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Ett okänt fel inträffade');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: "800px", margin: "0 auto" }}>
      <h1>ZelloResearch</h1>
      <p>
        Skriv in ditt huvudämne och eventuella parametrar nedan. När du skickar formuläret genereras en skräddarsydd rapport med hjälp av
        Gemini.
      </p>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <label>
          Huvudämne:
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </label>
        <label>
          Frågor att besvara (komma‑separerade):
          <textarea
            value={questions}
            onChange={(e) => setQuestions(e.target.value)}
            rows={3}
            style={{ width: "100%", padding: "0.5rem" }}
          ></textarea>
        </label>
        <label>
          Målgrupp (valfritt):
          <input
            type="text"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </label>
        <label>
          Rapportlängd (t.ex. kort, medellång, lång):
          <input
            type="text"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </label>
        <label>
          Geografiskt fokus (valfritt):
          <input
            type="text"
            value={geography}
            onChange={(e) => setGeography(e.target.value)}
            style={{ width: "100%", padding: "0.5rem" }}
          />
        </label>
        <label>
          Uteslut (valfritt, komma‑separerade):
          <textarea
            value={exclude}
            onChange={(e) => setExclude(e.target.value)}
            rows={2}
            style={{ width: "100%", padding: "0.5rem" }}
          ></textarea>
        </label>
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Genererar..." : "Skapa rapport"}
        </button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {report && (
        <section style={{ marginTop: "2rem" }}>
          <h2>Genererad rapport</h2>
          <article
            style={{ whiteSpace: "pre-wrap", lineHeight: 1.5 }}
            dangerouslySetInnerHTML={{ __html: report.replace(/\n/g, "<br />") }}
          ></article>
        </section>
      )}
    </div>
  );
}
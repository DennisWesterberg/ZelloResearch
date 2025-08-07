"use client";

/**
 * Hero‑komponenten visar en stor rubrik, en beskrivande text och en
 * call‑to‑action som länkar ned till formuläret. Den är inspirerad av
 * layouten i din AI‑Studio‑prototyp och ger användaren en tydlig
 * introduktion till tjänsten.
 */
export default function Hero() {
  return (
    <section
      className="hero-section"
      style={{
        padding: "4rem 1rem",
        textAlign: "center",
        background: "linear-gradient(90deg, #f5f5f5 0%, #ffffff 100%)",
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: 700,
          marginBottom: "1rem",
        }}
      >
        ZelloResearch
      </h1>
      <p
        style={{
          fontSize: "1.25rem",
          marginBottom: "2rem",
          maxWidth: "600px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        Få djupgående insikter och skräddarsydda rapporter med AI‑driven research
        som kombinerar avancerad resonering och webbsökning.
      </p>
      <a
        href="#order-form"
        style={{
          display: "inline-block",
          padding: "0.75rem 1.5rem",
          backgroundColor: "#0070f3",
          color: "white",
          borderRadius: "4px",
          fontWeight: 600,
        }}
      >
        Kom igång
      </a>
    </section>
  );
}
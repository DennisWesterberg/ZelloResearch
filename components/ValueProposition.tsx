"use client";

/**
 * ValueProposition listar några av de främsta fördelarna med
 * ZelloResearch. Varje punkt består av en rubrik och en kort
 * beskrivning. Utseendet är inspirerat av din AI‑Studio‑design med
 * fokus på tydlighet och struktur.
 */
export default function ValueProposition() {
  const items = [
    {
      title: "Expertinsikter",
      description:
        "Rapporterna bygger på djup research med kombinerad resonering och Googles webbsökning för att ge faktabaserade slutsatser.",
    },
    {
      title: "Skräddarsytt innehåll",
      description:
        "Varje rapport anpassas efter ditt huvudämne, dina frågor och din målgrupp för maximal relevans.",
    },
    {
      title: "Källhänvisningar",
      description:
        "Systemet inkluderar källhänvisningar och citat så att du kan verifiera uppgifterna och gå vidare till originalkällorna.",
    },
  ];
  return (
    <section
      style={{
        padding: "3rem 1rem",
        backgroundColor: "#ffffff",
      }}
    >
      <h2
        style={{
          fontSize: "2rem",
          fontWeight: 700,
          textAlign: "center",
          marginBottom: "2rem",
        }}
      >
        Varför välja ZelloResearch?
      </h2>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {items.map((item) => (
          <div
            key={item.title}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              padding: "1rem",
              borderRadius: "8px",
              backgroundColor: "#f9f9f9",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
            }}
          >
            <h3 style={{ fontSize: "1.25rem", fontWeight: 600 }}>{item.title}</h3>
            <p style={{ fontSize: "1rem", lineHeight: 1.5 }}>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
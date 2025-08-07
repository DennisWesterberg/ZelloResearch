"use client";

/**
 * HowItWorks beskriver processen i tre enkla steg, från
 * formulärinmatning till research och leverans av rapporten. Denna
 * komponent ger besökaren en överskådlig bild av arbetsflödet.
 */
export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Fyll i formuläret",
      description:
        "Ange ditt huvudämne och dina önskemål om målgrupp, frågor, längd och geografi.",
    },
    {
      number: 2,
      title: "AI‑driven research",
      description:
        "Vår bakgrundsagent använder Gemini med djup research och Googles sökverktyg för att samla in och analysera data.",
    },
    {
      number: 3,
      title: "Färdig rapport",
      description:
        "Du får en strukturerad rapport med introduktion, huvudavsnitt, sammanfattning och källhänvisningar.",
    },
  ];
  return (
    <section
      style={{
        padding: "3rem 1rem",
        backgroundColor: "#f5f5f5",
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
        Så fungerar det
      </h2>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {steps.map((step) => (
          <div
            key={step.number}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "1rem",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor: "#0070f3",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
              }}
            >
              {step.number}
            </div>
            <div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 600 }}>{step.title}</h3>
              <p style={{ fontSize: "1rem", lineHeight: 1.5 }}>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
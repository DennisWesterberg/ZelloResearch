"use client";

interface ReportViewerProps {
  report: string | null;
}

/**
 * ReportViewer visar den genererade rapporten om en sådan finns. Den
 * konverterar radbrytningar till HTML‑brytningar så att texten
 * presenteras på ett läsbart sätt. Om rapporten innehåller
 * markdownrubriker (##, ###) visas de som större rubriker via
 * minimal CSS.
 */
export default function ReportViewer({ report }: ReportViewerProps) {
  if (!report) return null;
  // Konvertera enkla markdownrubriker och listor till HTML.
  // Detta är en mycket enkel parser som stödjer rubriker och listpunkter.
  const html = report
    .split("\n")
    .map((line) => {
      if (line.startsWith("### ")) {
        return `<h3 style=\"font-size:1.25rem;font-weight:600;margin-top:1rem\">${line.substring(4)}</h3>`;
      }
      if (line.startsWith("## ")) {
        return `<h2 style=\"font-size:1.5rem;font-weight:700;margin-top:1.5rem\">${line.substring(3)}</h2>`;
      }
      if (line.startsWith("- ")) {
        return `<li>${line.substring(2)}</li>`;
      }
      return `<p>${line}</p>`;
    })
    .join("");
  // Konvertera alla listor till <ul>
  const listified = html.replace(/(<li>.*?<\/li>)/gs, (match) => `<ul style="margin-left:1.5rem;list-style-type:disc">${match}</ul>`);
  return (
    <section
      style={{
        padding: "3rem 1rem",
        backgroundColor: "#f9f9f9",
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
        Din rapport
      </h2>
      <article
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          lineHeight: 1.6,
        }}
        dangerouslySetInnerHTML={{ __html: listified }}
      ></article>
    </section>
  );
}
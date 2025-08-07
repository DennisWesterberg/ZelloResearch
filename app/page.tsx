"use client";

import { useState } from "react";
import Hero from "../components/Hero";
import ValueProposition from "../components/ValueProposition";
import HowItWorks from "../components/HowItWorks";
import OrderForm from "../components/OrderForm";
import ReportViewer from "../components/ReportViewer";

/**
 * Detta är huvudsidan för ZelloResearch. Den bygger upp sidan genom
 * att komponera flera sektioner: hero, värdeerbjudande, hur det
 * fungerar, beställningsformulär och rapportvisning. Rapporten
 * genereras via OrderForm och lagras i state för att visas av
 * ReportViewer.
 */
export default function HomePage() {
  const [report, setReport] = useState<string | null>(null);

  function handleReportGenerated(text: string) {
    setReport(text);
  }

  return (
    <main style={{ color: "var(--foreground)", background: "var(--background)" }}>
      <Hero />
      <ValueProposition />
      <HowItWorks />
      <OrderForm onReport={handleReportGenerated} />
      {report && <ReportViewer report={report} />}
    </main>
  );
}
import { NextResponse } from 'next/server';
// Vi använder fetch direkt mot Gemini‑API:t för att möjliggöra
// användning av verktyget för Google Search (djup research). Vi
// importerar därför inte längre GoogleGenerativeAI från
// @google/generative-ai.
import { initFirestore } from '@/lib/firebaseAdmin';

/**
 * API‑route för att generera en rapport baserad på användarens inmatning.
 * Denna funktion anropar Googles Gemini‑modell via SDK och returnerar
 * resultatet som JSON. Miljövariabeln `GEMINI_API_KEY` måste vara satt
 * i servern (t.ex. i `.env.local`).
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      topic,
      questions,
      audience,
      length,
      geography,
      exclude,
    }: {
      topic?: string;
      questions?: string;
      audience?: string;
      length?: string;
      geography?: string;
      exclude?: string;
    } = body;

    if (!topic || topic.trim().length === 0) {
      return NextResponse.json(
        { error: 'Huvudämne saknas.' },
        { status: 400 },
      );
    }

    // Hämta API‑nyckeln från miljövariabel. Den behövs för att anropa
    // Google Generative Language API direkt via HTTP. Om nyckeln saknas
    // returnerar vi 500.
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API‑nyckel saknas på servern.' },
        { status: 500 },
      );
    }

    // Formatera prompten. Detta bygger på strukturen i din MVP med
    // introduktion, huvudavsnitt, sammanfattning och källor. Parametrar
    // injiceras i texten för att styra vad rapporten ska handla om.
    const promptParts: string[] = [];
    promptParts.push(
      'Du är en erfaren forskare och copywriter med förmåga att skriva långa rapporter på god svenska. Du hjälper en entreprenör att ta fram en rapport som ger fördjupade insikter.'
    );
    promptParts.push(
      `Huvudämnet för rapporten är "${topic}".`
    );
    if (questions && questions.trim()) {
      promptParts.push(
        `Följande frågor ska besvaras i rapporten: ${questions}.`
      );
    }
    if (audience && audience.trim()) {
      promptParts.push(
        `Målgruppen är: ${audience}. Anpassa tonläge och språk därefter.`
      );
    }
    if (length && length.trim()) {
      promptParts.push(
        `Rapportens omfattning är: ${length}.`
      );
    }
    if (geography && geography.trim()) {
      promptParts.push(
        `Geografiskt fokus: ${geography}.`
      );
    }
    if (exclude && exclude.trim()) {
      promptParts.push(
        `Undvik att behandla följande: ${exclude}.`
      );
    }
    promptParts.push(
      'Rapporten ska innehålla: en introduktion som sätter scenen, utförliga huvudavsnitt med underrubriker, en avslutande sammanfattning med punkter, samt en källförteckning med minst fem trovärdiga källor. Använd inte "–" i texten. Tänk på att skriva engagerande och med tydliga rubriker.'
    );
    promptParts.push(
      'Presentera slutresultatet i tydlig markdown med rubriker (## för huvudavsnitt och ### för underrubriker) och punktlistor för sammanfattningen och källor.'
    );

    const prompt = promptParts.join('\n');

    // Anropa Gemini API direkt via HTTP med verktyget google_search för
    // djup research. Vi använder modellen 1.5‑flash, som är samma som
    // tidigare, men tack vare verktyget kan modellen hämta aktuell
    // information från webben när det behövs. Dokumentation:
    // https://ai.google.dev/gemini-api/docs/google-search
    const endpoint =
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';
    const apiResponse = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        // För Gemini 1.5 använder vi det äldre verktyget
        // google_search_retrieval i dynamiskt läge. Detta gör att modellen
        // endast söker när den tror det behövs och undviker extra API‑krav
        // om Google Search‑verktyget inte är aktiverat i projektet.
        tools: [
          {
            google_search_retrieval: {
              dynamic_retrieval_config: {
                mode: 'MODE_DYNAMIC',
                dynamic_threshold: 0.7,
              },
            },
          },
        ],
      }),
    });
    if (!apiResponse.ok) {
      const errorData = await apiResponse.json().catch(() => ({}));
      const errorMessage = errorData?.error?.message || 'Fel vid anrop till AI‑tjänst.';
      return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
    const data = await apiResponse.json();
    // Extrahera svaret. Strukturen är candidates[0].content.parts[0].text.
    const responseText: string =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

    // Försök spara rapporten i Firestore om databas finns initierad.
    const db = initFirestore();
    if (db) {
      try {
        await db.collection('reports').add({
          createdAt: new Date(),
          topic,
          questions,
          audience,
          length,
          geography,
          exclude,
          report: responseText,
        });
      } catch (err) {
        // Logga men fortsätt. Fel i lagring ska inte hindra svaret.
        console.error('Fel vid lagring i Firestore', err);
      }
    }

    return NextResponse.json({ report: responseText });
  } catch (error: unknown) {
    // Vid okända fel loggas det till serverns konsol.
    console.error('Fel vid generering', error);
    return NextResponse.json(
      { error: 'Det uppstod ett serverfel vid generering av rapporten.' },
      { status: 500 },
    );
  }
}
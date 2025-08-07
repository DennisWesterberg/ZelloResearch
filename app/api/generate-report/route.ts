import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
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

    // Skapa en instans av klienten. API‑nyckeln måste finnas.
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API‑nyckel saknas på servern.' },
        { status: 500 },
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    // Välj en modell. 1.5‑flash är snabb och kostnadseffektiv för denna typ av uppgift.
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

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

    // Generera texten.
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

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
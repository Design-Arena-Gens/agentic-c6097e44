import { AnalysisResult } from "@/lib/analyzer";
import clsx from "classnames";

const relevanceTone: Record<AnalysisResult["lapses"][number]["relevance"], string> = {
  hoch: "border-red-500/30 bg-red-50 text-red-900",
  mittel: "border-amber-500/30 bg-amber-50 text-amber-900",
  niedrig: "border-slate-400/30 bg-slate-50 text-slate-900"
};

interface Props {
  result: AnalysisResult;
}

export function AnalysisResultView({ result }: Props) {
  const hasLapses = result.lapses.length > 0;
  return (
    <div className="grid gap-6">
      <section className="section">
        <div className="badge">Kurzüberblick</div>
        <p style={{ marginTop: 16, color: "#0f172a", lineHeight: 1.6 }}>{result.overview}</p>
      </section>

      <section className="section">
        <div className="badge">Auffällige Punkte</div>
        {hasLapses ? (
          <ul style={{ marginTop: 16 }}>
            {result.lapses.map((lapse) => (
              <li key={lapse.id}>
                <div
                  className={clsx(
                    "rounded-xl border px-4 py-3",
                    "shadow-sm transition",
                    relevanceTone[lapse.relevance]
                  )}
                >
                  <strong style={{ display: "block", marginBottom: 4 }}>{lapse.title}</strong>
                  <span style={{ display: "block", lineHeight: 1.5 }}>{lapse.insight}</span>
                  <span
                    style={{
                      display: "inline-flex",
                      marginTop: 8,
                      fontSize: "0.7rem",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase"
                    }}
                  >
                    Relevanz: {lapse.relevance}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ marginTop: 16, lineHeight: 1.6 }}>
            Keine deutlichen Systemlücken sichtbar. Der Bescheid wirkt formal konsistent.
          </p>
        )}
      </section>

      <section className="section">
        <div className="badge">Klartext-Erklärung</div>
        <div style={{ marginTop: 16 }}>
          {result.clarifications.map((paragraph, idx) => (
            <p key={idx} style={{ marginTop: idx === 0 ? 0 : 12, lineHeight: 1.6 }}>
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="badge">Strategischer Hinweis</div>
        <p style={{ marginTop: 16, lineHeight: 1.6 }}>{result.strategyHint}</p>
      </section>

      <section className="section">
        <div className="badge">Hinweis</div>
        <p style={{ marginTop: 16, lineHeight: 1.6 }}>{result.disclaimer}</p>
      </section>
    </div>
  );
}

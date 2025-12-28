"use client";

import { useMemo, useState } from "react";
import { AnalysisResultView } from "@/components/analysis-result";
import { analyzeText } from "@/lib/analyzer";

const demoText = `
Ablehnungsbescheid

Sehr geehrte Frau Beispiel,

Ihr Antrag auf Kostenübernahme wird in der Regel nicht bewilligt, sofern die gesetzlichen Voraussetzungen nicht erfüllt sind. Eine Prüfung ergab, dass hier grundsätzlich kein Anspruch besteht. Die Entscheidung kann gemäß § 45 SGB X getroffen werden. Ein Widerspruch ist nicht notwendig.

Mit freundlichen Grüßen
Ihre Behörde
`;

export default function HomePage() {
  const [input, setInput] = useState("");
  const [useDemo, setUseDemo] = useState(false);

  const activeText = useDemo ? demoText : input;
  const analysis = useMemo(() => analyzeText(activeText), [activeText]);

  return (
    <main style={{ padding: "64px 20px" }}>
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gap: 32,
          color: "#e2e8f0"
        }}
      >
        <header
          className="hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: 24,
            alignItems: "start"
          }}
        >
          <div
            className="section"
            style={{
              background: "rgba(15, 23, 42, 0.75)",
              color: "#e2e8f0",
              border: "1px solid rgba(148, 163, 184, 0.15)",
              boxShadow: "0 30px 80px -60px rgba(15, 23, 42, 1)"
            }}
          >
            <div className="badge" style={{ background: "rgba(59,130,246,0.15)", color: "#bfdbfe" }}>
              SYSTEM ATLAS
            </div>
            <h1 style={{ fontSize: "2.4rem", marginTop: 16, marginBottom: 12, color: "#f1f5f9" }}>
              Strategische Analyse von Behördenbescheiden
            </h1>
            <p style={{ lineHeight: 1.6, color: "#cbd5f5", fontSize: "1.05rem" }}>
              SYSTEM ATLAS beleuchtet Verwaltungslogik aus Sicht der Bürger:innen. Er markiert
              verwaltungstechnische Schwachstellen, erklärt formale Mängel verständlich und zeigt
              ruhig auf, wo Spielräume liegen könnten – ohne Rechtsberatung zu leisten.
            </p>
          </div>

          <div className="section" style={{ background: "rgba(248, 250, 252, 0.98)" }}>
            <div className="badge">Textanalyse</div>
            <label htmlFor="bescheid" style={{ display: "block", marginTop: 16, fontWeight: 600 }}>
              Bescheidtext einfügen
            </label>
            <textarea
              id="bescheid"
              placeholder="Hier den Bescheid oder relevante Auszüge einfügen..."
              value={useDemo ? demoText : input}
              onChange={(event) => {
                setInput(event.target.value);
                setUseDemo(false);
              }}
              style={{
                marginTop: 12,
                width: "100%",
                minHeight: 220,
                padding: 16,
                borderRadius: 12,
                border: "1px solid rgba(148, 163, 184, 0.35)",
                resize: "vertical",
                fontSize: "1rem",
                color: "#0f172a"
              }}
            />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 16 }}>
              <button
                type="button"
                onClick={() => setUseDemo((previous) => !previous)}
                style={{
                  borderRadius: 999,
                  padding: "10px 20px",
                  border: 0,
                  background: useDemo ? "#0f172a" : "#1e293b",
                  color: "#f8fafc",
                  cursor: "pointer",
                  fontWeight: 600,
                  letterSpacing: "0.03em"
                }}
              >
                {useDemo ? "Demo-Text entfernen" : "Demo-Text einsetzen"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setInput("");
                  setUseDemo(false);
                }}
                style={{
                  borderRadius: 999,
                  padding: "10px 20px",
                  border: "1px solid rgba(148, 163, 184, 0.6)",
                  background: "transparent",
                  color: "#1e293b",
                  cursor: "pointer",
                  fontWeight: 600,
                  letterSpacing: "0.03em"
                }}
              >
                Eingabe zurücksetzen
              </button>
            </div>
            <p style={{ marginTop: 16, lineHeight: 1.5, color: "#475569", fontSize: "0.9rem" }}>
              Die Analyse erfolgt lokal und speichert keine personenbezogenen Daten. Es handelt sich
              um ein strategisches Verständniswerkzeug – keine Rechtsberatung.
            </p>
          </div>
        </header>

        <AnalysisResultView result={analysis} />
      </div>
    </main>
  );
}

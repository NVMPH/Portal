import { useRef, useState } from "react";
import { SUGGESTIONS } from "../../data/content";
import { matchKb } from "../../lib/format";
import type { KbAnswer, Role } from "../../types";
import { CloseX, Sparkle } from "../ui/icons";
import styles from "./AskNvm.module.css";

interface Answer extends KbAnswer {
  q: string;
}

interface AskNvmProps {
  role: Role;
}

export function AskNvm({ role }: AskNvmProps) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null);
  const blurTimer = useRef<number | undefined>(undefined);

  const roleLabel = role === "taxateur" ? "Taxateur" : "Makelaar";

  const ask = (q: string) => {
    setAnswer({ q, ...matchKb(q) });
    setFeedback(null);
    setQuery(q);
  };

  return (
    <div className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.hero}>
          <div className={styles.eyebrow}>AskNVM</div>
          <div className={styles.title}>Hoe kan ik je vandaag helpen?</div>
          <div className={styles.inputRow}>
            <Sparkle />
            <input
              className={styles.input}
              value={query}
              placeholder="Stel een vraag aan AskNVM…"
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => {
                window.clearTimeout(blurTimer.current);
                setFocused(true);
              }}
              onBlur={() => {
                blurTimer.current = window.setTimeout(() => setFocused(false), 160);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && query.trim()) ask(query.trim());
              }}
              aria-label="Stel een vraag aan AskNVM"
            />
            <button className={styles.iconBtn} aria-label="Spraakinvoer">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#9a8978" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="2" width="6" height="11" rx="3" />
                <path d="M5 10a7 7 0 0 0 14 0M12 19v3" />
              </svg>
            </button>
            <button className={styles.iconBtn} aria-label="Foto toevoegen">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#9a8978" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z" />
                <circle cx="12" cy="13" r="3" />
              </svg>
            </button>
          </div>
        </div>

        {focused && !answer && (
          <div className={styles.suggestions}>
            <div className={styles.suggestionsHead}>POPULAIRE VRAGEN · {roleLabel.toUpperCase()}</div>
            {SUGGESTIONS[role].map((q) => (
              <button
                key={q}
                className={styles.suggestion}
                onMouseDown={(e) => {
                  e.preventDefault();
                  ask(q);
                }}
              >
                <span className={styles.suggestionIcon}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#005ad2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3" />
                    <path d="M12 17h.01" />
                  </svg>
                </span>
                <span className={styles.suggestionText}>{q}</span>
              </button>
            ))}
          </div>
        )}

        {answer && (
          <div className={styles.answer}>
            <div className={styles.answerHead}>
              <span className={styles.answerBrand}>
                <Sparkle />
                AskNVM
              </span>
              <button
                className={styles.answerClose}
                onClick={() => {
                  setAnswer(null);
                  setFeedback(null);
                }}
                aria-label="Antwoord sluiten"
              >
                <CloseX size={17} color="#9a8978" strokeWidth={2.2} />
              </button>
            </div>
            <div className={styles.answerQ}>{answer.q}</div>
            <div className={styles.answerBody}>{answer.body}</div>
            <div className={styles.sources}>
              {answer.sources.map((s) => (
                <span key={s} className={styles.source}>
                  {s}
                </span>
              ))}
            </div>
            <div className={styles.answerFoot}>
              <div className={styles.feedback}>
                <span className={styles.feedbackLabel}>Was dit nuttig?</span>
                <button
                  className={`${styles.fbBtn} ${feedback === "up" ? styles.fbUpActive : ""}`}
                  onClick={() => setFeedback("up")}
                  aria-label="Nuttig"
                  aria-pressed={feedback === "up"}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={feedback === "up" ? "#1e8a35" : "#b8b0a6"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 10v12" />
                    <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z" />
                  </svg>
                </button>
                <button
                  className={`${styles.fbBtn} ${feedback === "down" ? styles.fbDownActive : ""}`}
                  onClick={() => setFeedback("down")}
                  aria-label="Niet nuttig"
                  aria-pressed={feedback === "down"}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={feedback === "down" ? "#c5294a" : "#b8b0a6"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 14V2" />
                    <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88z" />
                  </svg>
                </button>
                {feedback && <span className={styles.fbThanks}>Bedankt!</span>}
              </div>
              <button
                className={styles.newQuestion}
                onClick={() => {
                  setAnswer(null);
                  setQuery("");
                  setFeedback(null);
                }}
              >
                Stel een nieuwe vraag
              </button>
            </div>
            <div className={styles.disclaimer}>Samengesteld uit NVM-bronnen. Controleer altijd de actuele richtlijnen.</div>
          </div>
        )}
      </div>
    </div>
  );
}

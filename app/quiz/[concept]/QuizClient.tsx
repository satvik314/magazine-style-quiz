"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Concept } from "@/lib/quizData";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

function verdictFor(score: number, total: number) {
  const pct = score / total;
  if (pct === 1) return "A flawless performance. The editors tip their hats.";
  if (pct >= 0.85) return "Splendid work — the staff suggests a celebratory pastry.";
  if (pct >= 0.6) return "A respectable showing. With one more cup of coffee, perfection awaits.";
  if (pct >= 0.4) return "A passable effort. The reading room has more for you to peruse.";
  return "The editors recommend a brisk re-read of the relevant volume.";
}

export default function QuizClient({ concept }: { concept: Concept }) {
  const total = concept.questions.length;
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const q = concept.questions[index];

  const score = useMemo(
    () =>
      answers.reduce(
        (acc, a, i) => acc + (a === concept.questions[i].correctIndex ? 1 : 0),
        0,
      ),
    [answers, concept.questions],
  );

  function choose(i: number) {
    if (picked !== null) return;
    setPicked(i);
    setAnswers((prev) => [...prev, i]);
  }

  function next() {
    if (index + 1 < total) {
      setIndex(index + 1);
      setPicked(null);
    } else {
      setFinished(true);
    }
  }

  function restart() {
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setFinished(false);
  }

  return (
    <main className="page">
      <article className="paper">
        <Link href="/" className="quiz-back">
          ← Back to the newsstand
        </Link>

        <header className="quiz-header">
          <div className="vol">{concept.issue} · The A.I. Quarterly</div>
          <h2>{concept.title}</h2>
          <div className="tag">{concept.tagline}</div>
          <div className="progress" aria-label="progress">
            {concept.questions.map((_, i) => (
              <span
                key={i}
                className={
                  "pip " +
                  (finished || i < index
                    ? "done"
                    : i === index
                      ? "current"
                      : "")
                }
              />
            ))}
          </div>
        </header>

        {!finished ? (
          <section className="question-card" key={index}>
            <div className="qnum">
              Question {index + 1} of {total}
            </div>
            <p className="prompt">{q.prompt}</p>

            <div className="options">
              {q.options.map((opt, i) => {
                let cls = "option";
                if (picked !== null) {
                  if (i === q.correctIndex) cls += " correct";
                  else if (i === picked) cls += " incorrect";
                }
                return (
                  <button
                    key={i}
                    className={cls}
                    onClick={() => choose(i)}
                    disabled={picked !== null}
                  >
                    <span className="letter">{LETTERS[i]}.</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <>
                <div className="explanation">
                  <strong>
                    {picked === q.correctIndex ? "Quite right." : "Not so."}
                  </strong>{" "}
                  {q.explanation}
                </div>
                <div className="controls">
                  <div />
                  <button className="btn" onClick={next}>
                    {index + 1 === total ? "See Results" : "Next Question →"}
                  </button>
                </div>
              </>
            )}
          </section>
        ) : (
          <section className="question-card result">
            <div className="qnum">The Final Verdict</div>
            <h3>Examination Complete</h3>
            <div className="score">
              {score}
              <small> / {total}</small>
            </div>
            <p className="verdict">{verdictFor(score, total)}</p>
            <div className="result-actions">
              <button className="btn" onClick={restart}>
                Retake This Volume
              </button>
              <Link href="/" className="btn ghost">
                Return to Newsstand
              </Link>
            </div>
          </section>
        )}
      </article>
    </main>
  );
}

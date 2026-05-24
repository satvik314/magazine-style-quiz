import Link from "next/link";
import { concepts } from "@/lib/quizData";

export default function Home() {
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="page">
      <article className="paper">
        <header className="masthead">
          <div className="kicker">Established MMXXVI · Five Cents</div>
          <h1>The A.I. Quarterly</h1>
          <div className="subtitle">
            A Magazine of Curious Questions on the Thinking Machine
          </div>
        </header>

        <div className="dateline">
          <span>{today}</span>
          <span>Vol. I · No. 1</span>
          <span>Brewed in Coffee Brown</span>
        </div>

        <p className="lede">
          Within these pages, the reader shall find five short examinations on
          the modern arts of artificial intelligence. Each contains seven
          questions of varied difficulty, designed to amuse, instruct, and —
          should the reader prove inattentive — to mildly embarrass. Select a
          volume below and begin.
        </p>

        <div className="section-rule">
          <span>The Five Volumes</span>
        </div>

        <div className="grid">
          {concepts.map((c) => (
            <Link key={c.slug} href={`/quiz/${c.slug}`} className="card">
              <div className="vol">{c.issue} · {c.questions.length} Questions</div>
              <h3>{c.title}</h3>
              <div className="tag">{c.tagline}</div>
              <p>{c.blurb}</p>
              <div className="cta">Begin the examination →</div>
            </Link>
          ))}
        </div>

        <div className="footer-note">
          Printed by hand · Served with a fresh pot of coffee
        </div>
      </article>
    </main>
  );
}

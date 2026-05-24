import { notFound } from "next/navigation";
import { concepts, getConcept } from "@/lib/quizData";
import QuizClient from "./QuizClient";

export function generateStaticParams() {
  return concepts.map((c) => ({ concept: c.slug }));
}

export default function QuizPage({
  params,
}: {
  params: { concept: string };
}) {
  const concept = getConcept(params.concept);
  if (!concept) notFound();
  return <QuizClient concept={concept} />;
}

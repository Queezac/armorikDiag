import DiagnosticPage from "@/components/diagnostics/DiagnosticPage";
import { diagnostics, getDiagnostic, getDiagnosticMetadata } from "@/lib/diagnostics";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return diagnostics.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const diagnostic = getDiagnostic((await params).slug);
  return diagnostic ? getDiagnosticMetadata(diagnostic) : {};
}

export default async function Page({ params }: Props) {
  const diagnostic = getDiagnostic((await params).slug);
  if (!diagnostic) notFound();
  return <DiagnosticPage diagnostic={diagnostic} />;
}

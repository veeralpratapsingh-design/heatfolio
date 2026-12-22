import type { Metadata } from "next";
import { Suspense } from "react";
import { Editor } from "@/components/editor/Editor";

export const metadata: Metadata = { title: "Editor · Heatfolio" };

export default function EditorPage() {
  return (
    <Suspense fallback={<p className="p-8 text-[var(--text-muted)]">Loading editor...</p>}>
      <Editor />
    </Suspense>
  );
}

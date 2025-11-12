import type { Tip } from "@/types/block";

export function TipCard({ tip }: { tip: Tip | null }) {
  if (!tip) return <p className="text-sm text-[color:var(--muted)]">Tip not available.</p>;
  return (
    <div className="space-y-2 text-sm">
      <div>Index: <span className="font-mono">{tip.index}</span></div>
      <div>Hash: <code className="font-mono break-all">{tip.hash}</code></div>
    </div>
  );
}

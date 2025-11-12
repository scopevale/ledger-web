"use client";

import { FormEvent, useState } from "react";
import { mineBlock } from "@/lib/api";

export default function MinePage() {
  const [target, setTarget] = useState<string>(process.env.NEXT_PUBLIC_DEFAULT_TARGET_BITS || "");
  const [result, setResult] = useState<string>("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setResult("Mining…");
    const bits = Number(target) || 20;
    const res = await mineBlock(bits).catch((e) => ({ ok: false, error: String(e) }));
    if ("ok" in res && !res.ok) {
      setResult(`Error: ${res.error}`);
    } else {
      setResult("Mined! Check /chain for new block.");
    }
  }

  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-4">Mine a Block</h2>
      <form onSubmit={onSubmit} className="flex items-end gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-sm text-[color:var(--muted)]">Target bits</span>
          <input
            className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 outline-none focus:ring-2 ring-white/20"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="e.g. 20"
            inputMode="numeric"
          />
        </label>
        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10"
        >
          Start Mining
        </button>
      </form>
      {result && <p className="mt-4 text-sm">{result}</p>}
    </div>
  );
}

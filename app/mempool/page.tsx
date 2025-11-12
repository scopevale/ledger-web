"use client";

import { useEffect, useState } from "react";
import { getMempool } from "@/lib/api";
import type { Transaction } from "@/types/tx";

export default function MempoolPage() {
  const [txs, setTxs] = useState<Transaction[]>([]);
  useEffect(() => {
    getMempool().then(setTxs).catch(() => setTxs([]));
  }, []);
  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-4">Mempool</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-[color:var(--muted)]">
            <tr>
              <th className="py-2">ID</th>
              <th className="py-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {txs.map((t) => (
              <tr key={t.id} className="border-t border-white/5">
                <td className="py-2 font-mono text-xs">{t.id}</td>
                <td className="py-2">{t.amount}</td>
              </tr>
            ))}
            {txs.length === 0 && (
              <tr>
                <td colSpan={2} className="py-6 text-[color:var(--muted)]">No transactions</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import type { Block } from "@/types/block";

function fmtTs(ts: number) {
  try {
    return new Date(ts * 1000).toLocaleString();
  } catch { return String(ts); }
}

export function BlocksTable({ blocks }: { blocks: Block[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-[color:var(--muted)]">
          <tr>
            <th className="py-2">Index</th>
            <th className="py-2">Timestamp</th>
            <th className="py-2">Tx Count</th>
            <th className="py-2">Hash</th>
            <th className="py-2">Prev</th>
            <th className="py-2">Merkle</th>
            <th className="py-2">Data Hash</th>
          </tr>
        </thead>
        <tbody>
          {blocks.map((b) => (
            <tr key={b.index} className="border-t border-white/5 align-top">
              <td className="py-2">{b.index}</td>
              <td className="py-2">{fmtTs(b.ts)}</td>
              <td className="py-2">{b.tx_count}</td>
              <td className="py-2 font-mono text-xs break-all">{b.hash}</td>
              <td className="py-2 font-mono text-xs break-all">{b.previous_hash}</td>
              <td className="py-2 font-mono text-xs break-all">{b.merkle_root}</td>
              <td className="py-2 font-mono text-xs break-all">{b.data_hash}</td>
            </tr>
          ))}
          {blocks.length === 0 && (
            <tr>
              <td colSpan={7} className="py-6 text-[color:var(--muted)]">No blocks returned.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

import Link from "next/link";

export function QuickLinks() {
  return (
    <ul className="space-y-2 text-sm">
      <li><Link className="hover:underline" href="/chain">View recent blocks</Link></li>
      <li><Link className="hover:underline" href="/mempool">Check the mempool</Link></li>
      <li><Link className="hover:underline" href="/mine">Mine a block</Link></li>
    </ul>
  );
}

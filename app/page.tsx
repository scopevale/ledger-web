import { getTip } from "@/lib/api";
import { TipCard } from "@/components/tip-card";
import { QuickLinks } from "@/components/quick-links";

export default async function Page() {
  const tip = await getTip().catch(() => null);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Chain Tip</h2>
        <TipCard tip={tip} />
      </div>
      <div className="card">
        <h2 className="text-lg font-semibold mb-4">Next steps</h2>
        <QuickLinks />
      </div>
    </div>
  );
}

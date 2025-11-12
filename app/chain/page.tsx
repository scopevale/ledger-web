import { getBlocks } from "@/lib/api";
import { BlocksTable } from "@/components/blocks-table";

export const revalidate = 5;

export default async function ChainPage() {
  const blocks = await getBlocks({ limit: 50 }).catch(() => []);
  return (
    <div className="card">
      <h2 className="text-lg font-semibold mb-4">Recent Blocks</h2>
      <BlocksTable blocks={blocks} />
    </div>
  );
}

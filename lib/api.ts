import { BACKEND_URL } from "./env";
import type { Block, Tip } from "@/types/block";
import type { Transaction } from "@/types/tx";

async function get<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BACKEND_URL}${path}`, { ...init, cache: "no-store" });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

async function post<T>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(`${BACKEND_URL}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

export async function getBlocks({ limit = 50 }: { limit?: number } = {}): Promise<Block[]> {
  // Expecting your Rust node at GET /chain/blocks (optionally ?limit=)
  const qs = new URLSearchParams();
  if (limit) qs.set("limit", String(limit));
  return get<Block[]>(`/chain/blocks${qs.size ? "?" + qs.toString() : ""}`);
}

export async function getTip(): Promise<Tip> {
  return get<Tip>("/chain/tip");
}

export async function getMempool(): Promise<Transaction[]> {
  return get<Transaction[]>("/mempool");
}

export async function mineBlock(targetBits: number): Promise<unknown> {
  // Your Rust iteration plans mention POST /mine with a target parameter
  return post("/mine", { target: targetBits });
}

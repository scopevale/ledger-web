export type Block = {
  index: number;
  ts: number;
  tx_count: number;
  hash: string;
  previous_hash: string;
  merkle_root: string;
  data_hash: string;
  data?: string;
};

export type Tip = {
  index: number;
  hash: string;
};

/** The settings form of version V20261105, before the CPU fallback. Frozen snapshot for `migrate`. */
export type BlockDataV20261105 = {
  seed: number;
  matrixSize: string;
  gpuMemory: string;
  cpu: string;
  mem: string;
};

/** The settings form, as the UI edits it. Strings as typed; an empty one means the default. */
export type BlockData = {
  /** Changes on every "Run again" so the run is not served from cache. */
  seed: number;
  matrixSize: string;
  gpuMemory: string;
  cpu: string;
  mem: string;
  /** When the backend reports that no GPU was granted, run the command again in CPU-only mode. */
  cpuFallback: boolean;
};

/** What the workflow reads. */
export type BlockArgs = {
  seed: number;
  matrixSize: string;
  gpuMemory: string;
  cpu: string;
  mem: string;
  cpuFallback: boolean;
};

/** Pre-V3 args shape, frozen snapshot for `upgradeLegacy`. */
export type LegacyBlockArgs = {
  seed: number;
  matrixSize: string;
  gpuMemory: string;
  cpu: string;
  mem: string;
};

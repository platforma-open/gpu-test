# @platforma-open/milaboratories.gpu-test.workflow

## 0.10.0

### Minor Changes

- cd760de: Add the "Fall back to CPU-only mode" checkbox, on by default. The block asks the backend for a GPU. When the backend reports that no GPU is available (GPUMissed), the block runs again in CPU-only mode (exec fallbacks of workflow-tengo 7). When the checkbox is off, the run fails if no GPU is available. Upgrade the SDK to the latest versions (workflow-tengo 7.2.1, model and ui-vue 1.97.0, block-tools 2.24.1).

## 0.9.0

### Patch Changes

- 787c560: Structure updated to v3
- Updated dependencies [787c560]
  - @platforma-open/milaboratories.gpu-test.gpu-info@3.0.5

## 0.6.5

### Patch Changes

- 3de4101: The report prints the block id and its SHA-256 hash, the block_project_id of run telemetry, to find the run in Grafana.
- 9b8b004: SDK upgrade: workflow-tengo 6.20.0, so the commands of a block run report the block and its run in run telemetry.
- Updated dependencies [3de4101]
  - @platforma-open/milaboratories.gpu-test.gpu-info@3.0.4

## 0.6.4

### Patch Changes

- Updated dependencies [d36a970]
  - @platforma-open/milaboratories.gpu-test.gpu-info@3.0.3

## 0.6.3

### Patch Changes

- 58f0308: Upgrade SDK catalog and apply the block-tools structure upgrade. Migrate the
  workflow exec resource request to the new `resources({ onCPU, onGPU })` API,
  pin `vue` to `3.5.24`, drop the removed `@platforma-sdk/ui-vue/styles` import,
  and rename the model export `model` -> `platforma`.
- Updated dependencies [58f0308]
  - @platforma-open/milaboratories.gpu-test.gpu-info@3.0.2

## 0.6.2

### Patch Changes

- ed9febf: Bump SDK infrastructure to current versions.

  - `@platforma-sdk/workflow-tengo`: 5.13.1 → 5.24.0 — adds the `.gpuMemory()` exec-builder method. The April rename commit (`daf19df`, "Rename .gpu() to .gpuMemory()") updated the workflow source but left the catalog pin on 5.13.1, where the builder only exposes `.gpu()`. Every block run failed with `cannot get element from strictMap: key "gpuMemory" not found` on the `b.gpuMemory(...)` call.
  - `@platforma-sdk/tengo-builder`: 2.4.18 → 4.0.5 — required by CI's "old infrastructure package" check.
  - `@platforma-sdk/block-tools`: 2.7.2 → 2.10.6 — same.

- Updated dependencies [ed9febf]
  - @platforma-open/milaboratories.gpu-test.gpu-info@3.0.1

## 0.6.1

### Patch Changes

- Updated dependencies [8ed4476]
  - @platforma-open/milaboratories.gpu-test.gpu-info@3.0.0

## 0.6.0

### Minor Changes

- a4f96a4: .gpu() renamed to .gpuMemory()

## 0.5.0

### Minor Changes

- 3959c25: Replace GPU count with VRAM-based GPU memory selection

  - Model: `gpuCount` (number) replaced with `gpuMemory` (string, e.g. "16GiB")
  - Workflow: `.gpu(count)` replaced with `.gpu(memoryString)` for VRAM-based routing
  - UI: number input replaced with dropdown presets (No GPU, Any, 16 GiB, 24 GiB)
  - Software: added nvidia-cuda-nvrtc-cu12 and nvidia-cublas-cu12 for CuPy JIT/BLAS support

### Patch Changes

- Updated dependencies [3959c25]
  - @platforma-open/milaboratories.gpu-test.gpu-info@2.5.0

## 0.4.0

### Minor Changes

- 7a9356c: Add configurable GPU count and settings panel

  - Added `gpuCount` block argument (default: 1) to control GPU resource requests
  - Workflow conditionally calls `.gpu(N)` only when gpuCount > 0
  - UI redesigned with settings panel (PlSlideModal) matching platform conventions
  - Settings panel opens by default on fresh blocks
  - Added nvidia-cuda-nvrtc-cu12 and nvidia-cublas-cu12 to requirements for CuPy JIT/BLAS support

### Patch Changes

- Updated dependencies [7a9356c]
  - @platforma-open/milaboratories.gpu-test.gpu-info@2.4.0

## 0.3.6

### Patch Changes

- Updated dependencies [eac41c3]
  - @platforma-open/milaboratories.gpu-test.gpu-info@2.3.0

## 0.3.5

### Patch Changes

- Updated dependencies [afe8d2e]
  - @platforma-open/milaboratories.gpu-test.gpu-info@2.2.0

## 0.3.4

### Patch Changes

- Updated dependencies [3531822]
  - @platforma-open/milaboratories.gpu-test.gpu-info@2.1.4

## 0.3.3

### Patch Changes

- Updated dependencies [777caf1]
  - @platforma-open/milaboratories.gpu-test.gpu-info@2.1.3

## 0.3.2

### Patch Changes

- Updated dependencies [87689f0]
  - @platforma-open/milaboratories.gpu-test.gpu-info@2.1.2

## 0.3.1

### Patch Changes

- Updated dependencies [2c73d51]
  - @platforma-open/milaboratories.gpu-test.gpu-info@2.1.1

## 0.3.0

### Minor Changes

- ddb20d5: Add .gpu(1) to request GPU resources, update SDK to 5.13.1

### Patch Changes

- Updated dependencies [ddb20d5]
  - @platforma-open/milaboratories.gpu-test.gpu-info@2.1.0

## 0.2.3

### Patch Changes

- Updated dependencies [87d01a6]
  - @platforma-open/milaboratories.gpu-test.gpu-info@2.0.0

## 0.2.2

### Patch Changes

- f48f6d7: Add --seed arg for dedup busting, random initial seed, show seed in UI
- Updated dependencies [f48f6d7]
  - @platforma-open/milaboratories.gpu-test.gpu-info@1.0.2

## 0.2.1

### Patch Changes

- f48f6d7: Add --seed arg for dedup busting, random initial runId, show seed in UI
- Updated dependencies [f48f6d7]
  - @platforma-open/milaboratories.gpu-test.gpu-info@1.0.1

## 0.2.0

### Minor Changes

- f129183: Initial release of GPU test block — detects GPU via CuPy, nvidia-smi, PyTorch and reports hardware info with benchmark

### Patch Changes

- Updated dependencies [f129183]
  - @platforma-open/milaboratories.gpu-test.gpu-info@0.9.0

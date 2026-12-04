# @platforma-open/milaboratories.gpu-test.ui

## 0.10.0

### Minor Changes

- cd760de: Add the "Fall back to CPU-only mode" checkbox, on by default. The block asks the backend for a GPU. When the backend reports that no GPU is available (GPUMissed), the block runs again in CPU-only mode (exec fallbacks of workflow-tengo 7). When the checkbox is off, the run fails if no GPU is available. Upgrade the SDK to the latest versions (workflow-tengo 7.2.1, model and ui-vue 1.97.0, block-tools 2.24.1).

### Patch Changes

- Updated dependencies [cd760de]
  - @platforma-open/milaboratories.gpu-test.model@0.10.0

## 0.9.0

### Minor Changes

- 9d8ec81: Migrate block to BlockModelV3 with its kind. A template can preset the benchmark size and the CPU, RAM and GPU memory a run asks for; existing projects keep their settings through the legacy upgrade.

### Patch Changes

- Updated dependencies [9d8ec81]
  - @platforma-open/milaboratories.gpu-test.model@0.9.0

## 0.5.1

### Patch Changes

- 58f0308: Upgrade SDK catalog and apply the block-tools structure upgrade. Migrate the
  workflow exec resource request to the new `resources({ onCPU, onGPU })` API,
  pin `vue` to `3.5.24`, drop the removed `@platforma-sdk/ui-vue/styles` import,
  and rename the model export `model` -> `platforma`.
- Updated dependencies [58f0308]
  - @platforma-open/milaboratories.gpu-test.model@0.4.1

## 0.5.0

### Minor Changes

- 3959c25: Replace GPU count with VRAM-based GPU memory selection

  - Model: `gpuCount` (number) replaced with `gpuMemory` (string, e.g. "16GiB")
  - Workflow: `.gpu(count)` replaced with `.gpu(memoryString)` for VRAM-based routing
  - UI: number input replaced with dropdown presets (No GPU, Any, 16 GiB, 24 GiB)
  - Software: added nvidia-cuda-nvrtc-cu12 and nvidia-cublas-cu12 for CuPy JIT/BLAS support

### Patch Changes

- Updated dependencies [3959c25]
  - @platforma-open/milaboratories.gpu-test.model@0.4.0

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
  - @platforma-open/milaboratories.gpu-test.model@0.3.0

## 0.3.1

### Patch Changes

- Updated dependencies [69f58a3]
  - @platforma-open/milaboratories.gpu-test.model@0.2.3

## 0.3.0

### Minor Changes

- 87d01a6: Block renamed to `GPU Detection`, requirements cleaned up

## 0.2.2

### Patch Changes

- f48f6d7: Add --seed arg for dedup busting, random initial seed, show seed in UI
- Updated dependencies [f48f6d7]
  - @platforma-open/milaboratories.gpu-test.model@0.2.2

## 0.2.1

### Patch Changes

- f48f6d7: Add --seed arg for dedup busting, random initial runId, show seed in UI
- Updated dependencies [f48f6d7]
  - @platforma-open/milaboratories.gpu-test.model@0.2.1

## 0.2.0

### Minor Changes

- f129183: Initial release of GPU test block — detects GPU via CuPy, nvidia-smi, PyTorch and reports hardware info with benchmark

### Patch Changes

- Updated dependencies [f129183]
  - @platforma-open/milaboratories.gpu-test.model@0.2.0

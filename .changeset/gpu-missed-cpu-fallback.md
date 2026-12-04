---
"@platforma-open/milaboratories.gpu-test": minor
"@platforma-open/milaboratories.gpu-test.model": minor
"@platforma-open/milaboratories.gpu-test.ui": minor
"@platforma-open/milaboratories.gpu-test.workflow": minor
---

Add the "Fall back to CPU-only mode" checkbox, on by default. The block asks the backend for a GPU. When the backend reports that no GPU is available (GPUMissed), the block runs again in CPU-only mode (exec fallbacks of workflow-tengo 7). When the checkbox is off, the run fails if no GPU is available. Upgrade the SDK to the latest versions (workflow-tengo 7.2.1, model and ui-vue 1.97.0, block-tools 2.24.1).

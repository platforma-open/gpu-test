<script setup lang="ts">
import {
  PlBlockPage,
  PlBtnGhost,
  PlBtnSecondary,
  PlCheckbox,
  PlDropdown,
  PlLogView,
  PlSlideModal,
  PlMaskIcon24,
  PlNumberField,
} from "@platforma-sdk/ui-vue";
import { computed, reactive } from "vue";
import { useApp } from "../app";

const app = useApp();

const gpuInfo = computed(() => app.model.outputs.gpuInfo);
const gpuLog = computed(() => app.model.outputs.gpuLog);
const seed = computed(() => app.model.outputs.seed);
const isRunning = computed(() => app.model.outputs.isRunning);
const hasRun = computed(() => gpuInfo.value !== undefined || gpuLog.value !== undefined);

const data = reactive({
  settingsOpen: !hasRun.value,
});

function rerun() {
  app.model.data.seed = Math.floor(Math.random() * 2147483647);
}
</script>

<template>
  <PlBlockPage>
    <template #title>GPU Detection Report</template>
    <template #append>
      <PlBtnGhost @click.stop="() => (data.settingsOpen = true)">
        Settings
        <template #append>
          <PlMaskIcon24 name="settings" />
        </template>
      </PlBtnGhost>
    </template>

    <PlSlideModal v-model="data.settingsOpen">
      <template #title>Settings</template>

      <PlDropdown
        v-model="app.model.data.matrixSize"
        label="Benchmark matrix size (approx. RAM/VRAM working set)"
        :options="[
          { value: '1000', label: '1000×1000 (~12 MB)' },
          { value: '2000', label: '2000×2000 (~48 MB)' },
          { value: '4000', label: '4000×4000 (~192 MB)' },
          { value: '8000', label: '8000×8000 (~768 MB)' },
          { value: '16000', label: '16000×16000 (~3 GB)' },
          { value: '32000', label: '32000×32000 (~12 GB)' },
        ]"
      />

      <PlDropdown
        v-model="app.model.data.gpuMemory"
        label="GPU memory (VRAM)"
        :options="[
          { value: '', label: 'No GPU' },
          { value: '1GiB', label: 'Any GPU (1 GiB minimum)' },
          { value: '16GiB', label: '16 GiB (T4)' },
          { value: '24GiB', label: '24 GiB (A10G/L4)' },
          { value: '36GiB', label: '36 GiB' },
          { value: '48GiB', label: '48 GiB (A6000/L40)' },
          { value: '60GiB', label: '60 GiB' },
        ]"
      />

      <PlCheckbox v-model="app.model.data.cpuFallback" :disabled="app.model.data.gpuMemory === ''">
        Fall back to CPU-only mode when no GPU is available
      </PlCheckbox>

      <PlDropdown
        v-model="app.model.data.cpu"
        label="CPU cores"
        :options="[
          { value: '1', label: '1' },
          { value: '2', label: '2' },
          { value: '4', label: '4' },
          { value: '8', label: '8' },
          { value: '16', label: '16' },
          { value: '32', label: '32' },
        ]"
      />

      <PlDropdown
        v-model="app.model.data.mem"
        label="RAM"
        :options="[
          { value: '1GiB', label: '1 GiB' },
          { value: '2GiB', label: '2 GiB' },
          { value: '4GiB', label: '4 GiB' },
          { value: '8GiB', label: '8 GiB' },
          { value: '16GiB', label: '16 GiB' },
          { value: '32GiB', label: '32 GiB' },
          { value: '64GiB', label: '64 GiB' },
        ]"
      />

      <PlNumberField
        v-model="app.model.data.seed"
        label="Seed (change to re-run)"
        :minValue="0"
        :maxValue="2147483647"
      />

      <PlBtnSecondary :disabled="isRunning" @click="rerun"> Re-run GPU detection </PlBtnSecondary>
    </PlSlideModal>

    <div v-if="!hasRun && !isRunning" class="status-message">
      Press <b>Run</b> button to start GPU detection
    </div>

    <div v-else-if="isRunning" class="status-message">Running GPU detection...</div>

    <div v-else-if="gpuInfo">
      <div
        class="summary-banner"
        :class="gpuInfo.gpu_available ? 'gpu-available' : 'gpu-unavailable'"
      >
        {{ gpuInfo.gpu_available ? "GPU AVAILABLE" : "GPU NOT AVAILABLE" }}
        <span class="seed-label">seed: {{ seed }}</span>
      </div>

      <section v-if="gpuInfo.cupy.available" class="info-section">
        <h3>GPU Devices (CuPy)</h3>
        <p>CUDA version: {{ gpuInfo.cupy.cuda_version ?? "N/A" }}</p>
        <table class="info-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>VRAM</th>
              <th>Free</th>
              <th>Compute</th>
              <th>SMs</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="dev in gpuInfo.cupy.devices" :key="dev.index">
              <td>{{ dev.index }}</td>
              <td>{{ dev.name }}</td>
              <td>{{ dev.total_memory_mb }} MB</td>
              <td>{{ dev.free_memory_mb }} MB</td>
              <td>{{ dev.major }}.{{ dev.minor }}</td>
              <td>{{ dev.multi_processor_count }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section v-if="!gpuInfo.cupy.available" class="info-section">
        <h3>CuPy</h3>
        <p>Not available{{ gpuInfo.cupy.error ? ": " + gpuInfo.cupy.error : "" }}</p>
      </section>

      <section v-if="gpuInfo.nvidia_smi.available" class="info-section">
        <h3>nvidia-smi</h3>
        <p>Driver: {{ gpuInfo.nvidia_smi.driver_version }}</p>
        <table class="info-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>VRAM Total</th>
              <th>VRAM Free</th>
              <th>VRAM Used</th>
              <th>Temp</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="dev in gpuInfo.nvidia_smi.devices" :key="dev.index">
              <td>{{ dev.index }}</td>
              <td>{{ dev.name }}</td>
              <td>{{ dev.memory_total_mb }} MB</td>
              <td>{{ dev.memory_free_mb }} MB</td>
              <td>{{ dev.memory_used_mb }} MB</td>
              <td>{{ dev.temperature_c != null ? dev.temperature_c + "°C" : "N/A" }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="info-section">
        <h3>Environment Variables</h3>
        <table class="info-table">
          <tbody>
            <tr v-for="(val, key) in gpuInfo.environment" :key="key">
              <td class="env-key">{{ key }}</td>
              <td :class="{ 'not-set': val === null }">{{ val ?? "(not set)" }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section v-if="gpuInfo.benchmark.ran" class="info-section">
        <h3>
          Benchmark ({{ gpuInfo.benchmark.matrix_size }}x{{ gpuInfo.benchmark.matrix_size }} matrix
          multiply, {{ gpuInfo.benchmark.backend }})
        </h3>
        <table class="info-table">
          <tbody>
            <tr>
              <td>Backend</td>
              <td>{{ gpuInfo.benchmark.backend }}</td>
            </tr>
            <tr>
              <td>CPU time</td>
              <td>{{ gpuInfo.benchmark.cpu_time_ms }} ms</td>
            </tr>
            <tr>
              <td>GPU time</td>
              <td>{{ gpuInfo.benchmark.gpu_time_ms }} ms</td>
            </tr>
            <tr>
              <td>Speedup</td>
              <td>{{ gpuInfo.benchmark.speedup }}x</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section v-if="gpuInfo.benchmark.skipped" class="info-section">
        <h3>Benchmark</h3>
        <p>{{ gpuInfo.benchmark.skipped }}</p>
      </section>

      <section v-if="!gpuInfo.nvidia_smi.available" class="info-section">
        <h3>nvidia-smi</h3>
        <table class="info-table">
          <tbody>
            <tr>
              <td class="env-key">Command</td>
              <td>
                <code>{{ gpuInfo.nvidia_smi.command ?? "N/A" }}</code>
              </td>
            </tr>
            <tr>
              <td class="env-key">Exit code</td>
              <td>{{ gpuInfo.nvidia_smi.returncode ?? "N/A" }}</td>
            </tr>
            <tr v-if="gpuInfo.nvidia_smi.error">
              <td class="env-key">Error</td>
              <td>{{ gpuInfo.nvidia_smi.error }}</td>
            </tr>
            <tr v-if="gpuInfo.nvidia_smi.stdout">
              <td class="env-key">Stdout</td>
              <td>
                <pre class="log-pre">{{ gpuInfo.nvidia_smi.stdout }}</pre>
              </td>
            </tr>
            <tr v-if="gpuInfo.nvidia_smi.stderr">
              <td class="env-key">Stderr</td>
              <td>
                <pre class="log-pre">{{ gpuInfo.nvidia_smi.stderr }}</pre>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>

    <div v-if="gpuLog" class="info-section">
      <h3>Raw Log</h3>
      <PlLogView :log-handle="gpuLog" />
    </div>
  </PlBlockPage>
</template>

<style scoped>
.summary-banner {
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 700;
  font-size: 16px;
  margin-bottom: 16px;
  text-align: center;
}

.gpu-available {
  background: #d4edda;
  color: #155724;
}

.seed-label {
  font-size: 12px;
  font-weight: 400;
  margin-left: 16px;
  opacity: 0.7;
}

.gpu-unavailable {
  background: #f8d7da;
  color: #721c24;
}

.info-section {
  margin-bottom: 24px;
}

.info-section h3 {
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
}

.info-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.info-table th,
.info-table td {
  padding: 6px 12px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
}

.info-table th {
  font-weight: 600;
  background: #f5f5f5;
}

.env-key {
  font-family: monospace;
  font-weight: 600;
}

.not-set {
  color: #999;
  font-style: italic;
}

.log-pre {
  margin: 0;
  font-size: 12px;
  white-space: pre-wrap;
  word-break: break-all;
}

.status-message {
  padding: 24px;
  text-align: center;
  color: #666;
}
</style>

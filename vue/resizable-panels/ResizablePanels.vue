<!-- Resizable Panels · Motionmart · Chassis pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <ResizablePanels v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createResizablePanels, type ResizablePanels, type ResizablePanelsOptions } from './resizable-panels';

const props = defineProps<Partial<ResizablePanelsOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: ResizablePanels | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createResizablePanels(host.value!, options as ResizablePanelsOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>

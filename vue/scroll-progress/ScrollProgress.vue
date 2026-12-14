<!-- Scroll Progress · Motionmart · Chassis pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <ScrollProgress v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createScrollProgress, type ScrollProgress, type ScrollProgressOptions } from './scroll-progress';

const props = defineProps<Partial<ScrollProgressOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: ScrollProgress | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createScrollProgress(host.value!, options as ScrollProgressOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>

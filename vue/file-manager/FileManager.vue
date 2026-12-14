<!-- File Manager · Motionmart · Chassis pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <FileManager v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createFileManager, type FileManager, type FileManagerOptions } from './file-manager';

const props = defineProps<Partial<FileManagerOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: FileManager | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createFileManager(host.value!, options as FileManagerOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>

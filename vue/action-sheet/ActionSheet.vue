<!-- Action Sheet · Motionmart · Chassis pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <ActionSheet v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createActionSheet, type ActionSheet, type ActionSheetOptions } from './action-sheet';

const props = defineProps<Partial<ActionSheetOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: ActionSheet | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createActionSheet(host.value!, options as ActionSheetOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>

<!-- Navbar · Motionmart · Chassis pack · © 2026 Motionmart. MIT License. -->
<!-- Usage: <Navbar v-bind="options" />  ·  ref.value.api() returns the component API -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { accentStyle, createNavbar, type Navbar, type NavbarOptions } from './navbar';

const props = defineProps<Partial<NavbarOptions> & { accent?: string }>();
const host = ref<HTMLElement>();
let api: Navbar | undefined;

function mount() {
  api?.destroy();
  const { accent: _accent, ...options } = props;
  api = createNavbar(host.value!, options as NavbarOptions);
}
onMounted(mount);
watch(() => JSON.stringify(props), mount);
onBeforeUnmount(() => api?.destroy());
defineExpose({ api: () => api });
</script>

<template>
  <div ref="host" :style="props.accent ? accentStyle(props.accent) : undefined" />
</template>

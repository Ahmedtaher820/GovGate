<script setup lang="ts">
import { ref } from 'vue';
import { ChevronDown, ChevronUp } from "lucide-vue-next";

interface Props {
  description: string;
}

const props = defineProps<Props>();

const isDescOpen = ref(true);

const toggleDescription = () => {
  isDescOpen.value = !isDescOpen.value;
};
</script>

<template>
  <div class="bg-white py-8 rounded-3xl  space-y-4">
    <div 
      @click="toggleDescription"
      class="flex items-center justify-between cursor-pointer select-none"
    >
      <h2 class="text-lg font-bold text-gray-900 tracking-tight">Service Description</h2>
      <button type="button" class="text-gray-500 hover:text-gray-800 transition-colors">
        <ChevronUp v-if="isDescOpen" :size="20" />
        <ChevronDown v-else :size="20" />
      </button>
    </div>

    <!-- Expandable Body Content -->
    <div v-show="isDescOpen" class="pt-2">
      <p class="text-sm  leading-7">
        {{ props.description }}
      </p>
    </div>
  </div>
</template>
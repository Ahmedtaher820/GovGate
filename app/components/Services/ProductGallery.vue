<script setup lang="ts">
import { ref } from 'vue';

interface Props {
  images: string[];
  title: string;
}

const props = defineProps<Props>();

const activeImageIndex = ref(0);

const selectImage = (index: number) => {
  activeImageIndex.value = index;
};
</script>

<template>
  <div class="flex flex-col sm:flex-row gap-4 bg-white py-6 w-full">
    <!-- Vertical Thumbnail List -->
    <div class="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible order-2 sm:order-1">
      <button
        v-for="(img, idx) in props.images"
        :key="idx"
        type="button"
        @click="selectImage(idx)"
        class="w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 bg-gray-50"
        :class="activeImageIndex === idx ? 'border-[#5E24A5] shadow-sm scale-105' : 'border-gray-200 opacity-70 hover:opacity-100'"
      >
        <img :src="img" :alt="`${props.title} thumb ${idx}`" class="w-full h-full object-cover" />
      </button>
    </div>

    <!-- Main Display Active Image -->
    <div class="relative w-full w-full h-[400px] sm:h-[450px] rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 order-1 sm:order-2 flex items-center justify-center">
      <img 
        :src="props.images[activeImageIndex]" 
        :alt="props.title" 
        class="w-full h-full object-cover transition-all duration-300" 
      />
    </div>
  </div>
</template>
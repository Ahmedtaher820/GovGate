<script setup lang="ts">
import { Heart } from "lucide-vue-next";
import { Button } from "@/components/ui/button";

export interface ProductInfo {
  id: string | number;
  title: string;
  storeName: string;
  description: string;
  priceText: string;
  isFavorite?: boolean;
}

interface Props {
  product: ProductInfo;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'place-order', id: string | number): void;
  (e: 'add-to-cart', id: string | number): void;
  (e: 'toggle-favorite', id: string | number): void;
  (e: 'request-sample', id: string | number): void;
}>();
</script>

<template>
  <div class="bg-white py-8 pe-8 rounded-3xl space-y-6">
    <!-- Title & Favorite -->
    <div class="flex items-start justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 tracking-tight">{{ props.product.title }}</h1>
        <div class="flex items-center gap-2 mt-1.5">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
          <span class="text-xs font-semibold text-gray-500">{{ props.product.storeName }}</span>
        </div>
      </div>
      <button 
        type="button" 
        @click="emit('toggle-favorite', props.product.id)"
        class="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-purple-600 hover:border-purple-200 transition-colors bg-white shadow-xs"
        aria-label="Favorite"
      >
        <Heart 
          :size="20" 
          :class="props.product.isFavorite ? 'text-purple-600 fill-purple-600' : 'text-gray-400'" 
        />
      </button>
    </div>

    <!-- Short Description -->
    <p class="text-sm text-gray-500 leading-relaxed">
      {{ props.product.description }}
    </p>

    <hr class="border-gray-100" />

    <!-- Price & Action Section -->
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <span class="text-[18px] font-semibold">Service Price</span>
        <span class="text-3xl font-extrabold ">{{ props.product.priceText }}</span>
      </div>

      <!-- Buttons Action -->
      <div class="grid grid-cols-2 gap-4 pt-2">
        <Button 
          @click="emit('place-order', props.product.id)"
          class="w-full bg-[#5E24A5] hover:bg-[#5E24A5]/90 text-white font-semibold h-[46px] rounded-xl shadow-xs"
        >
          Place Order
        </Button>
        <Button 
          variant="outline"
          @click="emit('add-to-cart', props.product.id)"
          class="w-full border-purple-200 text-[#5E24A5] hover:bg-purple-50 font-semibold h-[46px] rounded-xl shadow-xs"
        >
          Add To Cart
        </Button>
      </div>

      <!-- Sample Request Info -->
      <div class="text-xs text-gray-500 pt-1">
        Get samples of <span class="font-semibold text-gray-800">$5/Piece</span> 
        <button 
          type="button" 
          @click="emit('request-sample', props.product.id)"
          class="text-blue-600 font-semibold hover:underline ml-1"
        >
          Request Sample
        </button>
      </div>
    </div>
  </div>
</template>
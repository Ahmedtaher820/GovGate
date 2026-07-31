<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
//#region Imports Icons
import { Heart, ShoppingCart } from "lucide-vue-next";
//#endregion

/***************************************
 **** Section Imports Components *******
 ***************************************/
//#region Imports Components
//#endregion

/***************************************
 **** Section General Imports  *********
 ***************************************/
//#region General Imports
//#endregion

/***************************************
 **** Section Props Declaration ******
 ***************************************/
//#region Props
export interface ServiceItem {
  id: string | number;
  title: string;
  description: string;
  image: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  isFavorite?: boolean;
}

interface Props {
  item: ServiceItem;
}

const props = defineProps<Props>();
//#endregion

/***************************************
 **** Section Emits Declaration ********
 ***************************************/
//#region Emits
const emit = defineEmits<{
  (e: "toggle-favorite", id: string | number): void;
  (e: "add-to-cart", id: string | number): void;
}>();
//#endregion

/***************************************
 **** Section Variables Declaration ****
 ***************************************/
//#region Variables
//#endregion

/***************************************
 **** Section Meta Declaration ******
 ***************************************/
//#region Meta
//#endregion

/***************************************
 **** Section Computed Variables ******
 ***************************************/
//#region Computed
//#endregion

/***************************************
 **** Section Watchers *****************
 ***************************************/
//#region Watchers
//#endregion

/***************************************
 **** Section Lifecycle Hooks  *********
 ***************************************/
//#region Lifecycle Hooks
//#endregion

/***************************************
 **** Section Functions Declaration ****
 ***************************************/
//#region Functions
function handleFavoriteClick() {
  emit("toggle-favorite", props.item.id);
}

function handleAddToCart() {
  emit("add-to-cart", props.item.id);
}

function navigateToDetailsPage() {
  console.log("hey");

  navigateTo(`/services/${props.item.id}`);
}
//#endregion
</script>

<template>
  <div
    class="w-full max-w-sm bg-white rounded-3xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between"
  >
    <!-- Top Image Container -->
    <div
      class="relative w-full h-48 rounded-2xl overflow-hidden bg-gray-100 cursor-pointer"
      @click="navigateToDetailsPage"
    >
      <img
        :src="item.image"
        :alt="item.title"
        class="w-full h-full object-cover"
      />

      <!-- Top Badge -->
      <div
        v-if="item.badge"
        class="absolute top-3 left-3 bg-amber-700 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-xs"
      >
        {{ item.badge }}
      </div>

      <!-- Favorite Button -->
      <button
        type="button"
        @click="handleFavoriteClick"
        class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center text-gray-600 hover:bg-white transition-colors shadow-xs"
        aria-label="Favorite"
      >
        <Heart
          :size="18"
          class="transition-colors"
          :class="
            item.isFavorite
              ? 'text-purple-600 fill-purple-600'
              : 'text-gray-500'
          "
        />
      </button>
    </div>

    <!-- Content Section -->
    <div class="pt-4 pb-2 space-y-2">
      <!-- Title -->
      <h3 class="text-lg font-bold text-gray-900 tracking-tight">
        {{ item.title }}
      </h3>

      <!-- Description -->
      <p class="text-xs text-gray-500 leading-relaxed line-clamp-2">
        {{ item.description }}
      </p>
    </div>

    <!-- Bottom Action / Price Bar -->
    <div class="pt-2 flex items-center justify-between">
      <button
        type="button"
        @click="handleAddToCart"
        class="flex items-center gap-2 px-4 py-2.5 rounded-full border border-purple-200 text-purple-600 hover:bg-purple-50 transition-colors text-sm font-semibold shadow-xs"
      >
        <ShoppingCart :size="16" />
        <span>${{ item.price.toFixed(2) }}</span>
      </button>

      <!-- Old Price (If available) -->
      <div
        v-if="item.oldPrice"
        class="text-xs text-gray-400 line-through font-medium"
      >
        ${{ item.oldPrice.toFixed(2) }}
      </div>
    </div>
  </div>
</template>

<style scoped></style>

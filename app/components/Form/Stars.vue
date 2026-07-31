<script setup lang="ts">
/***************************************
 **** Section Imports Components *******
 ***************************************/
//#region Imports Components
import { Label } from "@/components/ui/label";
//#endregion

/***************************************
 **** Section General Imports  *********
 ***************************************/
//#region General Imports
import { ref } from "vue";
//#endregion

/***************************************
 **** Section Props Declaration ******
 ***************************************/
//#region Props
interface Props {
  maxStars?: number;
}

withDefaults(defineProps<Props>(), {
  maxStars: 5,
});
//#endregion

/***************************************
 **** Section Emits Declaration ********
 ***************************************/
//#region Emits
const emit = defineEmits<{
  (e: "update:rating", rating: number | null): void;
}>();
//#endregion

/***************************************
 **** Section Variables Declaration ****
 ***************************************/
//#region Variables
// Holds the currently selected star filter (null means no star filter selected)
const selectedRating = defineModel<number | null>("stars", { default: 3 });
// Holds the star currently being hovered for smooth UX feedback
const hoveredRating = ref<number | null>(null);
//#endregion

/***************************************
 **** Section Functions Declaration ****
 ***************************************/
//#region Functions
const handleStarClick = (starCount: number) => {
  // Clicking the same rating again clears the filter
  if (selectedRating.value === starCount) {
    selectedRating.value = null;
  } else {
    selectedRating.value = starCount;
  }
  emit("update:rating", selectedRating.value);
};

const clearFilter = () => {
  selectedRating.value = null;
  emit("update:rating", null);
};
//#endregion
</script>

<template>
  <div
    class="w-full max-w-md p-6 bg-white rounded-xl border border-gray-200 shadow-sm space-y-4"
  >
    <div class="flex items-center justify-between">
      <Label class="text-[16px] font-bold text-gray-900">Star Rating</Label>
      <button
        v-if="selectedRating !== null"
        @click="clearFilter"
        class="text-xs text-purple-600 hover:underline font-medium"
      >
        Clear
      </button>
    </div>

    <!-- Interactive Star Buttons -->
    <div class="flex items-center">
      <button
        v-for="star in maxStars"
        :key="star"
        type="button"
        @click="handleStarClick(star)"
        @mouseenter="hoveredRating = star"
        @mouseleave="hoveredRating = null"
        class="p-1 focus:outline-none transition-transform hover:scale-110"
        :aria-label="`${star} Stars`"
      >
        <svg
          class="w-7 h-7 transition-colors"
          :class="{
            'text-[#A16207] fill-[#A16207]':
              hoveredRating !== null
                ? star <= hoveredRating
                : selectedRating !== null && star <= selectedRating,
            'text-gray-300 fill-gray-100': !(hoveredRating !== null
              ? star <= hoveredRating
              : selectedRating !== null && star <= selectedRating),
          }"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385c.132.555-.42 1.001-.9.702l-4.733-2.981a.563.563 0 00-.588 0L6.28 19.61c-.48.298-1.032-.147-.9-.702l1.285-5.385a.563.563 0 00-.182-.557l-4.204-3.602c-.38-.325-.178-.948.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
          />
        </svg>
      </button>
      <span class="ml-2 text-sm font-medium text-gray-600">
        {{ selectedRating ? `${selectedRating} Stars & Up` : "All Ratings" }}
      </span>
    </div>
  </div>
</template>

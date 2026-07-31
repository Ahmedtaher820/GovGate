<script setup lang="ts">
/***************************************
 **** Section General Imports  *********
 ***************************************/
/***************************************
 **** Section Types ********************
 ***************************************/
interface RecommendationItem {
  id: string | number;
  title: string;
}

/***************************************
 **** Section Emits ********************
 ***************************************/
const emit = defineEmits<{
  (e: "apply", id: string | number): void;
}>();

/***************************************
 **** Section Variables (No Props) *****
 ***************************************/
const sectionTitle = ref("You May Also Need");

const items = ref<RecommendationItem[]>([
  { id: 1, title: "Residency Cancellation" },
  { id: 2, title: "Change Visa Status" },
  { id: 3, title: "Family Visa" },
  { id: 4, title: "Emirates ID Renewal" },
  { id: 5, title: "Entry Permit" },
]);

/***************************************
 **** Section Functions ****************
 ***************************************/
const handleApply = (id: string | number) => {
  emit("apply", id);
};
</script>

<template>
  <div class="w-full space-y-6">
    <!-- Section Title -->
    <div class="text-center">
      <h2 class="text-2xl font-bold text-gray-900 tracking-tight">{{ sectionTitle }}</h2>
    </div>

    <!-- Recommendations Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      <div
        v-for="item in items"
        :key="item.id"
        class="bg-purple-50/70 border border-purple-100/80 rounded-3xl p-6 flex flex-col items-center justify-end gap-4 text-center min-h-[160px] shadow-xs transition-all hover:shadow-md"
      >
        <!-- Service Title -->
        <h3 class="text-base font-bold text-[#5E24A5] tracking-tight leading-snug">
          {{ item.title }}
        </h3>

        <!-- Apply Button -->
        <button
          type="button"
          @click="handleApply(item.id)"
          class="px-6 py-2 rounded-xl border border-purple-600 text-[#5E24A5] bg-transparent hover:bg-purple-100/60 text-xs font-semibold transition-colors shadow-xs"
        >
          Apply
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
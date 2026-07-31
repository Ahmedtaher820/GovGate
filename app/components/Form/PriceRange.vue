<script setup lang="ts">
/***************************************
 **** Section Imports Components *******
 ***************************************/
//#region Imports Components
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
//#endregion

/***************************************
 **** Section General Imports  *********
 ***************************************/
//#region General Imports
import { ref, watch } from "vue";
//#endregion

/***************************************
 **** Section Variables Declaration ****
 ***************************************/
//#region Variables
// Array containing [min, max] values
const rangeValues = defineModel<number[]>("price", { default: [20, 40] });

// Temporary string models for manual input fields to handle smooth typing
const minValueInput = ref<number | string>(rangeValues.value[0]);
const maxValueInput = ref<number | string>(rangeValues.value[1]);
//#endregion

/***************************************
 **** Section Watchers *****************
 ***************************************/
//#region Watchers
// Sync slider changes down to the input fields
watch(
  rangeValues,
  (newVal) => {
    minValueInput.value = newVal[0];
    maxValueInput.value = newVal[1];
  },
  { deep: true },
);
//#endregion

/***************************************
 **** Section Functions Declaration ****
 ***************************************/
//#region Functions
// Update slider when typing in minimum input
const updateMinInput = () => {
  let val = Number(minValueInput.value);
  if (isNaN(val)) return;
  if (val < 0) val = 0;
  if (val > rangeValues.value[1]) val = rangeValues.value[1];
  rangeValues.value = [val, rangeValues.value[1]];
};

// Update slider when typing in maximum input
const updateMaxInput = () => {
  let val = Number(maxValueInput.value);
  if (isNaN(val)) return;
  if (val > 100) val = 100;
  if (val < rangeValues.value[0]) val = rangeValues.value[0];
  rangeValues.value = [rangeValues.value[0], val];
};
//#endregion
</script>

<template>
  <div
    class="w-full max-w-md p-6 bg-white rounded-xl border border-gray-200 shadow-sm space-y-2"
  >
    <div class="flex flex-col space-y-2">
      <Label class="text-sm font-semibold text-gray-800"
        >Price Range Selector</Label
      >
      <span class="text-xs text-gray-500"
        >Select your desired budget range using the slider or inputs.</span
      >
    </div>

    <!-- Shadcn Range Slider Component -->
    <Slider
      v-model="rangeValues"
      :max="100"
      :min="0"
      :step="1"
      class="w-full custom-slider py-4"
    />

    <!-- Number Inputs Grid -->
    <div class="grid grid-cols-2 gap-4">
      <div class="space-y-1.5">
        <Label for="min-price" class="text-xs text-gray-600">Minimum</Label>
        <div class="relative">
          <span
            class="absolute inset-y-0 left-0 flex items-center pl-3 text-xs text-gray-400"
            >$</span
          >
          <Input
            id="min-price"
            type="number"
            v-model="minValueInput"
            @change="updateMinInput"
            class="pl-7"
          />
        </div>
      </div>

      <div class="space-y-1.5">
        <Label for="max-price" class="text-xs text-gray-600">Maximum</Label>
        <div class="relative">
          <span
            class="absolute inset-y-0 left-0 flex items-center pl-3 text-xs text-gray-400"
            >$</span
          >
          <Input
            id="max-price"
            type="number"
            v-model="maxValueInput"
            @change="updateMaxInput"
            class="pl-7"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Forces the background track height and line color to show up */
:deep(span[data-radix-vue-slider-track], [data-slot="slider-track"]) {
  position: relative !important;
  width: 100% !important;
  height: 8px !important;
  background-color: #e5e7eb !important; /* light gray background track */
  border-radius: 9999px !important;
  overflow: hidden;
}

/* Active range bar color */
:deep(span[data-radix-vue-slider-range], [data-slot="slider-range"]) {
  position: absolute !important;
  height: 100% !important;
  background-color: #9333ea !important; /* primary purple color */
}

/* Circles (thumbs) border and background matching color */
:deep(span[data-radix-vue-slider-thumb], [data-slot="slider-thumb"]) {
  border-color: #9333ea !important;
  background-color: #ffffff !important;
  border-width: 3px !important;
}
</style>
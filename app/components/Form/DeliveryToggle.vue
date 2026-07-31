<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
//#region Imports Icons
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
interface Option {
  id: string;
  label: string;
}

interface Props {
  title?: string;
  options?: Option[];
}

withDefaults(defineProps<Props>(), {
  title: "Delivery Options",
  options: () => [
    { id: "standard", label: "Standard" },
    { id: "pickup", label: "Pick Up" }
  ]
});
//#endregion

/***************************************
 **** Section Emits Declaration ********
 ***************************************/
//#region Emits
//#endregion

/***************************************
 **** Section Variables Declaration ****
 ***************************************/
//#region Variables
const selectedOption = defineModel<string>("delivery", { 
  default: "standard" 
});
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
const selectOption = (id: string) => {
  selectedOption.value = id;
};
//#endregion
</script>

<template>
  <div class="w-full max-w-sm p-6 bg-white rounded-3xl border border-gray-100 shadow-sm space-y-4">
    <!-- Header Title -->
    <h2 class="text-[18px] font-bold text-gray-900">{{ title }}</h2>

    <!-- Toggle Container -->
    <div class="relative flex items-center bg-gray-100/80 p-1.5 rounded-full w-full">
      <button
        v-for="option in options"
        :key="option.id"
        type="button"
        @click="selectOption(option.id)"
        class="relative flex-1 py-2.5 text-center text-sm font-semibold transition-all duration-200 z-10 cursor-pointer select-none"
        :class="selectedOption === option.id ? 'text-white' : 'text-gray-500 hover:text-gray-800'"
      >
        {{ option.label }}
      </button>

      <!-- Animated Background Pill -->
      <div 
        class="absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-[#5E24A5] rounded-full shadow-md transition-all duration-300 ease-in-out"
        :class="selectedOption === options[0].id ? 'left-1.5' : 'left-[calc(50%+3px)]'"
      ></div>
    </div>
  </div>
</template>

<style scoped>
</style>
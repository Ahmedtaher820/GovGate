<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 **************************************/
//#region Imports Icons
//#endregion

/***************************************
 **** Section Imports Components *******
 **************************************/
//#region Imports Components
//#endregion

/***************************************
 **** Section General Imports  *********
 **************************************/
//#region General Imports
//#endregion

/***************************************
 **** Section Props Declaration  ******
 **************************************/
//#region Props
//#endregion

/***************************************
 **** Section Emits Declaration ********
 **************************************/
//#region Emits
//#endregion

/***************************************
 **** Section Variables Declaration ****
 **************************************/
//#region Variables
const category = defineModel("category", { required: true });
const selectedCate = ref("amer");
const allCategories = ref([
  {
    name: "All Categories",
    value: "all",
  },
  {
    name: "Dubai",
    value: "dubai",
  },
  {
    name: "Services",
    value: "services",
  },
  {
    name: "Amer",
    value: "amer",
  },
  {
    name: "Gov",
    value: "gov",
  },
  {
    name: "Health",
    value: "health",
  },
  {
    name: "Home",
    value: "home",
  },
]);
//#endregion

/***************************************
 **** Section Meta Declaration  ******
 **************************************/
//#region Meta
//#endregion

/***************************************
 **** Section Computed Variables  ******
 **************************************/
//#region Computed
//#endregion

/***************************************
 **** Section Watchers *****************
 **************************************/
//#region Watchers

//#endregion

/***************************************
 **** Section Lifecycle Hooks  *********
 **************************************/
//#region Lifecycle Hooks
//#endregion

/***************************************
 **** Section Functions Declaration ****
 **************************************/
//#region Functions
function selectCategory(selectedCategory): void {
  category.value = selectedCategory.value;
  selectedCate.value = selectedCategory.value;
}
//#endregion
</script>

<template>
  <div
    class="categories flex gap-2 items-center bg-white px-20 py-3 rounded-2xl"
  >
    <div
      v-for="(category, index) in allCategories"
      :key="index"
      :class="`py-2 px-4 border rounded-2xl cursor-pointer ${selectedCate === category.value ? 'bg-primary-700 text-white' : ''}`"
      @click="selectCategory(category)"
    >
      {{ category.name }}
    </div>
  </div>
</template>

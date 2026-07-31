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
const filters = ref({
  category: "",
  price: [],
  rate: 4,
  services: [],
  delivery: "standard",
});
//#endregion

/***************************************
 **** Section Meta Declaration  ******
 **************************************/
//#region Meta
definePageMeta({
  layout: "service",
});
useHead({
  title: 'Service',
})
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
//#endregion
</script>

<template>
  <div class="services-page bg-[#F7F8FC] min-h-screen">
    <ServicesCategories v-model:category="filters.category" />
    <div class="grid grid-cols-12 gap-7 px-20 pt-5 mx-auto">
      <div class="col-span-3">
        <ServicesFilters v-model="filters" />
      </div>
      <div class="col-span-9">
        <ServicesCardList />
      </div>
    </div>
  </div>
</template>

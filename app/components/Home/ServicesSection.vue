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
const { t } = useI18n();
const services = ref([
  {
    title: "Amer Services",
    description:
      "Track Orders Mangental Track Orders Mangental Track Orders Mangental  ",
  },
  {
    title: "Amer Services",
    description:
      "Track Orders Mangental Track Orders Mangental Track Orders Mangental  ",
  },
  {
    title: "Amer Services",
    description:
      "Track Orders Mangental Track Orders Mangental Track Orders Mangental  ",
  },
  {
    title: "Amer Services",
    description:
      "Track Orders Mangental Track Orders Mangental Track Orders Mangental  ",
  },
  {
    title: "Amer Services",
    description:
      "Track Orders Mangental Track Orders Mangental Track Orders Mangental  ",
  },
  {
    title: "Amer Services",
    description:
      "Track Orders Mangental Track Orders Mangental Track Orders Mangental  ",
  },
  {
    title: "Amer Services",
    description:
      "Track Orders Mangental Track Orders Mangental Track Orders Mangental  ",
  },
  {
    title: "Amer Services",
    description:
      "Track Orders Mangental Track Orders Mangental Track Orders Mangental  ",
  },
]);
//#endregion0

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
//#endregion
</script>

<template>
  <div
    class="mt-8 flex flex-col items-center justify-center gap-4 w-full text-center"
  >
    <SharedOutlineButton />
    <div>
      <h2 class="text-[32px] font-bold">{{ t("services.header") }}</h2>
      <p class="text-textColor-800 text-[16px]">
        {{ t("services.description") }}
      </p>
    </div>
    <div class="mx-36 mt-2 overflow-hidden grid grid-cols-12 gap-4">
      <div
        v-for="(service, index) in services"
        :key="`top-${index}`"
        class="service-box col-span-3 h-[350px] rounded-3xl px-6 py-8 flex flex-col justify-between items-center"
      >
        <div class="text-center">
          <h3 class="text-primary-800 font-bold text-xl">
            {{ service.title }}
          </h3>

          <p class="mt-2 text-sm text-primary-500 leading-6">
            {{ service.description }}
          </p>
        </div>

        <NuxtImg src="/services/platform-1.svg" class="w-20 object-contain" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.service-box {
  background: linear-gradient(166.02deg, #f4f4f4 65.82%, #e0c8ff 91.18%);
  height: 350px;
}
</style>

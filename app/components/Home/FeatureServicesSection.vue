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
//#endregion
</script>

<template>
  <section class="featured-service min-h-screen text-center text-white py-8 my-8">
    <div class="container mx-auto">
      <SharedOutlineButton
        class="mx-auto"
        color="text-white"
        icon-position="right"
      />

      <h2 class="text-center text-4xl font-bold mt-5">
        {{ t("services.header") }}
      </h2>

      <p class="text-center text-primary-50 mt-2">
        {{ t("services.description") }}
      </p>
      <div class="flex flex-col items-center mt-16">
        <div class="flex justify-center">
          <div class="mt-20">
            <NuxtImg src="/services/img-2.png" class="w-[480px]" />
          </div>

          <div>
            <NuxtImg src="/services/img-3.png" class="w-[480px]" />
          </div>
        </div>

        <div class="mt-6">
          <NuxtImg src="/services/img-1.png" class="w-[480px]" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.featured-service {
  background: linear-gradient(
    180deg,
    #000000 0%,
    #5e24a5 24%,
    #000000 62%,
    #382b48 100%
  );
}

.featured-grid {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 24px; /* Control the spacing here */
}

.featured-card {
  width: 420px;
}

.left {
  margin-top: 80px;
}

.right {
  margin-top: 0;
}
</style>

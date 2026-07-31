  <script setup lang="ts">
  import CourseHeader from "~/components/my-subscriptions/course/CourseHeader.vue";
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
    <div class="app-layout">
      <AppNavBar />
      <AppHero />
      <main>
        <slot />
      </main>
      <AppFooter />
    </div>
  </template>

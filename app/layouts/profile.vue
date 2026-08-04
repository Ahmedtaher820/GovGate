<script setup lang="ts">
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
  <div>
    <AppNavBar />
    <div
      class="profile-layout lg:py-9 lg:px-20 py-4 px-10 w-full min-h-screen bg-zinc-100"
    >
      <div class="grid grid-cols-12 gap-6">
        <div class="col-span-3">
          <ProfileSidebar />
        </div>
        <div class="col-span-9">
          <main>
            <slot />
          </main>
        </div>
      </div>
    </div>
  </div>
</template>

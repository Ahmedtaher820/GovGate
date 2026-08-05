<!-- layouts/profile.vue -->
<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 **************************************/
//#region Imports Icons
import { Menu, X } from "lucide-vue-next";
//#endregion

/***************************************
 **** Section Imports Components *******
 **************************************/
//#region Imports Components
import { Button } from "~/components/ui/button";
//#endregion

/***************************************
 **** Section General Imports **********
 **************************************/
//#region General Imports
import { ref, watch, nextTick, computed } from "vue";
import gsap from "gsap";
//#endregion

/***************************************
 **** Section i18n & Direction *********
 **************************************/
//#region Direction Setup
const { locale, localeProperties } = useI18n();

// Reactively evaluate direction from locale properties or language code
const isRtl = computed(() => {
  return localeProperties.value?.dir === "rtl" || locale.value === "ar";
});
//#endregion

/***************************************
 **** Section Variables Declaration ****
 **************************************/
//#region Variables
const isMenuOpen = ref(false);
const drawerRef = ref<HTMLElement | null>(null);
const overlayRef = ref<HTMLElement | null>(null);
//#endregion

/***************************************
 **** Section Watchers *****************
 **************************************/
//#region Watchers
watch(isMenuOpen, async (newVal) => {
  await nextTick();
  if (newVal) {
    // In LTR: Slide in from Right (+100%)
    // In RTL: Slide in from Left (-100%)
    const slideFrom = isRtl.value ? "-100%" : "100%";

    if (overlayRef.value) {
      gsap.fromTo(
        overlayRef.value,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );
    }

    if (drawerRef.value) {
      gsap.fromTo(
        drawerRef.value,
        { x: slideFrom, opacity: 0 },
        { x: "0%", opacity: 1, duration: 0.35, ease: "power3.out" }
      );
    }
  }
});
//#endregion

/***************************************
 **** Section Functions Declaration ****
 **************************************/
//#region Functions
function toggleMenu() {
  if (isMenuOpen.value) {
    closeMenu();
  } else {
    isMenuOpen.value = true;
  }
}

function closeMenu() {
  if (!isMenuOpen.value) return;

  // In LTR: Exit back to Right (+100%)
  // In RTL: Exit back to Left (-100%)
  const slideTo = isRtl.value ? "-100%" : "100%";

  if (overlayRef.value) {
    gsap.to(overlayRef.value, { opacity: 0, duration: 0.25, ease: "power2.in" });
  }

  if (drawerRef.value) {
    gsap.to(drawerRef.value, {
      x: slideTo,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        isMenuOpen.value = false;
      },
    });
  } else {
    isMenuOpen.value = false;
  }
}

function handleSelect() {
  closeMenu();
}
//#endregion
</script>

<template>
  <div class="w-full max-w-full overflow-x-hidden">
    <AppNavBar />

    <div
      class="profile-layout overflow-x-hidden lg:py-9 lg:px-20 py-4 px-6 md:px-10 w-full min-h-screen bg-zinc-100 relative"
    >
      <!-- Mobile Top Icon-Only Button -->
      <div class="md:hidden flex ltr:justify-start rtl:justify-end mb-4">
        <Button
          type="button"
          @click="toggleMenu"
          aria-label="Toggle Navigation Menu"
          class="bg-[#5E24A5] hover:bg-[#4a1c84] text-white shadow-md rounded-2xl h-11 w-11 p-0 flex items-center justify-center transition-all shrink-0"
        >
          <Menu v-if="!isMenuOpen" :size="22" />
          <X v-else :size="22" />
        </Button>
      </div>

      <!-- Main Layout Grid -->
      <div class="grid grid-cols-12 gap-6 w-full max-w-full">
        <!-- Desktop Sidebar (md and above) -->
        <div class="hidden md:block col-span-4 lg:col-span-3">
          <ProfileSidebar @select="handleSelect" />
        </div>

        <!-- Main Content Area -->
        <div class="col-span-12 md:col-span-8 lg:col-span-9 w-full min-w-0">
          <main class="w-full overflow-x-hidden">
            <slot />
          </main>
        </div>
      </div>

      <!-- Mobile Off-Canvas Drawer (RTL / LTR Dynamic) -->
      <Teleport to="body">
        <div
          v-if="isMenuOpen"
          :dir="isRtl ? 'rtl' : 'ltr'"
          class="fixed inset-0 z-50 md:hidden flex overflow-hidden"
          :class="isRtl ? 'justify-start' : 'justify-end'"
        >
          <!-- Backdrop Overlay -->
          <div
            ref="overlayRef"
            @click="closeMenu"
            class="absolute inset-0 bg-black/40 backdrop-blur-xs"
          ></div>

          <!-- Slide-Over Sidebar Drawer -->
          <div
            ref="drawerRef"
            class="relative w-[280px] max-w-[80vw] h-full bg-white p-4 shadow-2xl z-10 overflow-y-hidden ltr:rounded-l-3xl rtl:rounded-l-3xl"
          >
            <!-- Drawer Header Close Button -->
            <div
              class="flex items-center pb-3 border-b border-gray-100 mb-3 ltr:justify-end rtl:justify-start"
            >
              <button
                type="button"
                @click="closeMenu"
                class="p-1.5 rounded-full bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors"
              >
                <X :size="18" />
              </button>
            </div>

            <!-- Profile Sidebar Inside Drawer -->
            <ProfileSidebar @select="handleSelect" />
          </div>
        </div>
      </Teleport>
    </div>
  </div>
</template>

<style scoped></style>
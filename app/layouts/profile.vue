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
import { ref, watch, nextTick } from "vue";
import gsap from "gsap";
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
    // Animate Overlay Fade In
    if (overlayRef.value) {
      gsap.fromTo(
        overlayRef.value,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );
    }
    // Animate Mobile Menu Drawer Slide Up
    if (drawerRef.value) {
      gsap.fromTo(
        drawerRef.value,
        { y: "100%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 0.4, ease: "back.out(1.1)" }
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

  if (overlayRef.value) {
    gsap.to(overlayRef.value, { opacity: 0, duration: 0.2, ease: "power2.in" });
  }

  if (drawerRef.value) {
    gsap.to(drawerRef.value, {
      y: "100%",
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

    <div class="profile-layout overflow-x-hidden lg:py-9 lg:px-20 py-4 px-6 md:px-10 w-full min-h-screen bg-zinc-100 relative pb-24 md:pb-10">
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

      <!-- Mobile Menu Toggle Floating Button (Below md) -->
      <div class="md:hidden fixed top-28 right-6 z-40">
        <Button
          type="button"
          @click="toggleMenu"
          class="bg-[#5E24A5] hover:bg-[#4a1c84] text-white shadow-lg rounded-full h-14 w-14 flex items-center justify-center p-0 transition-all"
        >
          <Menu v-if="!isMenuOpen" :size="24" />
          <X v-else :size="24" />
        </Button>
      </div>

      <!-- Mobile Drawer Modal & Overlay -->
      <Teleport to="body">
        <div v-if="isMenuOpen" class="fixed inset-0 z-50 md:hidden flex flex-col justify-end overflow-hidden">
          <!-- Backdrop Overlay -->
          <div
            ref="overlayRef"
            @click="closeMenu"
            class="absolute inset-0 bg-black/50 backdrop-blur-xs"
          ></div>

          <!-- Animated Bottom Sheet Content -->
          <div
            ref="drawerRef"
            class="relative w-full bg-white rounded-t-3xl p-4 max-h-[85vh] overflow-y-hidden shadow-2xl z-10"
          >
            <div class="flex items-center justify-between pb-3 px-2 border-b border-gray-100 mb-2">
              <span class="text-base font-bold text-gray-900">Navigation Menu</span>
              <button type="button" @click="closeMenu" class="text-gray-400 hover:text-gray-600 p-1">
                <X :size="20" />
              </button>
            </div>

            <!-- Sidebar Instance inside Mobile Drawer -->
            <ProfileSidebar @select="handleSelect" />
          </div>
        </div>
      </Teleport>
    </div>
  </div>
</template>

<style scoped></style>
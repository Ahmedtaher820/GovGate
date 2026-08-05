<!-- AppHeader.vue -->
<script setup lang="ts">
import { ref, onMounted, nextTick } from "vue";
import gsap from "gsap";

/***************************************
 **** Section i18n & Setup *************
 **************************************/
const { t } = useI18n();

const icons = [
  { name: "lucide:message-circle", key: "messages" },
  { name: "lucide:bell", key: "notifications" },
  { name: "lucide:shopping-basket", key: "cart" },
];

const userName = ref("Mohammed");
const isMobileMenuOpen = ref(false);

// References for GSAP targets
const headerRef = ref<HTMLElement | null>(null);
const logoRef = ref<HTMLElement | null>(null);
const searchRef = ref<HTMLElement | null>(null);
const rightActionsRef = ref<HTMLElement | null>(null);
const mobileMenuRef = ref<HTMLElement | null>(null);
const mobileItemsRef = ref<HTMLElement | null>(null);

/***************************************
 **** Section GSAP Animations **********
 **************************************/
onMounted(() => {
  const ctx = gsap.context(() => {
    // Desktop Entrance Timeline
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.6 } });

    tl.from(logoRef.value, { y: -20, opacity: 0 })
      .from(searchRef.value, { y: -20, opacity: 0, scale: 0.95 }, "-=0.4")
      .from(
        rightActionsRef.value ? rightActionsRef.value.children : [],
        { y: -15, opacity: 0, stagger: 0.08 },
        "-=0.3"
      );
  }, headerRef.value || undefined);

  return () => ctx.revert();
});

// Icon Hover Animation
function onIconHover(el: EventTarget | null, enter: boolean) {
  if (!el) return;
  gsap.to(el, {
    scale: enter ? 1.15 : 1,
    duration: 0.2,
    ease: "power1.out",
  });
}

// Mobile Drawer Animation Toggle
async function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
  await nextTick();

  if (isMobileMenuOpen.value) {
    gsap.fromTo(
      mobileMenuRef.value,
      { xPercent: 100, opacity: 0 },
      { xPercent: 0, opacity: 1, duration: 0.4, ease: "power3.out" }
    );
    if (mobileItemsRef.value) {
      gsap.fromTo(
        mobileItemsRef.value.children,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.3, stagger: 0.06, delay: 0.1, ease: "power2.out" }
      );
    }
  }
}
</script>

<template>
  <header
    ref="headerRef"
    class="relative z-40 flex items-center justify-between rounded-2xl bg-white px-4 sm:px-8 lg:px-12 py-4 shadow-sm"
  >
    <!-- Left Section: Logo & Search -->
    <div class="flex items-center gap-4 lg:gap-8 flex-1 max-w-4xl">
      <img ref="logoRef" src="/logo.svg" alt="Logo" class="h-9 sm:h-10 shrink-0" />

      <!-- Desktop Search Bar -->
      <div
        ref="searchRef"
        class="hidden sm:flex h-11 lg:h-12 items-center rounded-full bg-gray-100 px-4 lg:px-5 w-full max-w-xl transition-all focus-within:ring-2 focus-within:ring-sky-500/20 focus-within:bg-white border border-transparent focus-within:border-sky-200"
      >
        <Icon name="lucide:search" class="text-sky-500 text-lg shrink-0 ltr:mr-3 rtl:ml-3" />
        <input
          type="text"
          :placeholder="t('header.searchPlaceholder')"
          class="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
        />
      </div>
    </div>

    <!-- Right Section: Desktop Actions -->
    <div ref="rightActionsRef" class="hidden md:flex items-center gap-3 lg:gap-5">
      <!-- Location & Language Pill -->
      <div class="flex items-center border p-1.5 gap-3 sm:gap-4 rounded-3xl bg-[#F5F5F5]">
        <div class="rounded-2xl bg-white px-2.5 py-1 text-xs lg:text-sm flex items-center gap-1.5 font-semibold text-gray-700 shadow-2xs">
          <Icon name="lucide:map-pin" class="cursor-pointer text-base text-sky-500" />
          <span>{{ $t("header.location") }}</span>
        </div>

        <SharedLanguageSwitcher />
      </div>

      <!-- Action Icons -->
      <div class="flex items-center gap-3">
        <button
          v-for="icon in icons"
          :key="icon.key"
          type="button"
          class="p-1.5 rounded-full text-gray-600 hover:text-sky-500 transition-colors"
          @mouseenter="onIconHover($event.currentTarget, true)"
          @mouseleave="onIconHover($event.currentTarget, false)"
        >
          <Icon :name="icon.name" class="text-2xl cursor-pointer" />
        </button>
      </div>

      <!-- User Profile Avatar -->
      <div class="flex items-center gap-2.5 ltr:pl-2 rtl:pr-2 border-gray-200 ltr:border-l rtl:border-r">
        <img
          src="https://img.magnific.com/premium-vector/character-avatar-isolated_729149-194801.jpg?semt=ais_hybrid&w=740&q=80"
          alt="User Avatar"
          class="h-9 w-9 lg:h-10 lg:w-10 rounded-full object-cover ring-2 ring-sky-100 shrink-0"
        />
        <span class="font-semibold text-xs lg:text-sm text-gray-800 whitespace-nowrap">
          {{ $t("header.greeting", { name: userName }) }}
        </span>
      </div>
    </div>

    <!-- Mobile Hamburger Button -->
    <div class="flex md:hidden items-center gap-2">
      <SharedLanguageSwitcher />
      <button
        type="button"
        @click="toggleMobileMenu"
        class="p-2 text-gray-700 rounded-xl hover:bg-gray-100 transition-colors"
      >
        <Icon :name="isMobileMenuOpen ? 'lucide:x' : 'lucide:menu'" class="text-2xl" />
      </button>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div
      v-if="isMobileMenuOpen"
      ref="mobileMenuRef"
      class="fixed inset-x-0 top-[76px] p-4 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-lg md:hidden z-50 rounded-b-3xl"
    >
      <div ref="mobileItemsRef" class="flex flex-col gap-4">
        <!-- Mobile Search Bar -->
        <div class="flex h-11 items-center rounded-full bg-gray-100 px-4 w-full">
          <Icon name="lucide:search" class="text-sky-500 text-lg shrink-0 ltr:mr-3 rtl:ml-3" />
          <input
            type="text"
            :placeholder="t('header.searchPlaceholder')"
            class="w-full bg-transparent text-sm text-gray-800 outline-none"
          />
        </div>

        <!-- User Info Row -->
        <div class="flex items-center gap-3 p-2 bg-gray-50 rounded-2xl">
          <img
            src="https://img.magnific.com/premium-vector/character-avatar-isolated_729149-194801.jpg?semt=ais_hybrid&w=740&q=80"
            alt="User Avatar"
            class="h-10 w-10 rounded-full object-cover ring-2 ring-sky-100"
          />
          <div class="flex flex-col">
            <span class="font-bold text-sm text-gray-900">
              {{ $t("header.greeting", { name: userName }) }}
            </span>
            <div class="flex items-center gap-1 text-xs text-gray-500 font-medium">
              <Icon name="lucide:map-pin" class="text-sky-500" />
              <span>{{ $t("header.location") }}</span>
            </div>
          </div>
        </div>

        <!-- Mobile Actions Grid -->
        <div class="grid grid-cols-3 gap-2 pt-2 border-t border-gray-100">
          <button
            v-for="icon in icons"
            :key="icon.key"
            type="button"
            class="flex flex-col items-center justify-center p-3 rounded-2xl bg-gray-50 hover:bg-sky-50 text-gray-700 hover:text-sky-600 transition-colors gap-1"
          >
            <Icon :name="icon.name" class="text-2xl" />
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped></style>
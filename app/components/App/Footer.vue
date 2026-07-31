<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
//#region Imports Icons
import { Linkedin, Facebook, X } from "lucide-vue-next"; // or use custom icons / lucide equivalents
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
interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

interface Props {
  logoText?: string;
  tagline?: string;
  sections?: FooterSection[];
  copyrightText?: string;
  bgImage?: string;
}

withDefaults(defineProps<Props>(), {
  tagline: "Connecting Suppliers and Merchants Effortlessly",
  copyrightText: "© 2026 GOVGATE. All rights reserved.",
  bgImage:
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80",
  sections: () => [
    {
      title: "Overview",
      links: [
        { label: "Home", href: "#" },
        { label: "About us", href: "#" },
        { label: "Contact us", href: "#" },
      ],
    },
    {
      title: "Partners",
      links: [
        { label: "Join as Merchant", href: "#" },
        { label: "Join as Supplier", href: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Terms", href: "#" },
        { label: "Policy", href: "#" },
        { label: "Cookies", href: "#" },
      ],
    },
  ],
});
//#endregion

/***************************************
 **** Section Emits Declaration ********
 ***************************************/
//#region Emits
const emit = defineEmits<{
  (e: "link-click", href: string): void;
  (e: "social-click", platform: string): void;
}>();
//#endregion

/***************************************
 **** Section Variables Declaration ****
 ***************************************/
//#region Variables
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
//#endregion
</script>

<template>
  <footer class="w-full px-6 py-8 bg-[#F7F8FC]">
    <div
      class="relative w-full rounded-3xl overflow-hidden bg-cover bg-center shadow-lg"
      :style="{
        backgroundImage: `url('/services/footer.png')`,
      }"
    >
      <!-- Dark Overlay / Gradient -->
      <div
        class="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 "
      ></div>

      <!-- Footer Content Wrapper -->
      <div
        class="relative z-10 px-12 mx-auto  md:px-12 py-12 text-white flex flex-col"
      >
        <!-- Top Columns Section -->
        <div class="grid grid-cols-1 md:grid-cols-12 gap-10">
          <!-- Brand Logo & Tagline (Col Span 4) -->
          <div class="md:col-span-4 space-y-4">
            <!-- Custom Logo / Icon -->
              <NuxtImg src="/white-logo.svg" class="w-14 h-14" />
            <p
              class="text-base text-gray-300 max-w-xs leading-relaxed font-light"
            >
              Connecting Suppliers and Merchants <br />
              Effortlessly
            </p>
          </div>

          <!-- Navigation Columns (Col Span 8, split into columns) -->
          <div class="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div
              v-for="section in sections"
              :key="section.title"
              class="space-y-3"
            >
              <h3 class="text-xl font-semibold text-white tracking-wide">
                {{ section.title }}
              </h3>
              <ul class="space-y-2.5">
                <li v-for="link in section.links" :key="link.label">
                  <a
                    :href="link.href"
                    @click.prevent="emit('link-click', link.href)"
                    class="text-sm text-gray-50 hover:text-white transition-colors font-light"
                  >
                    {{ link.label }}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Divider -->
        <div class="mb-2 border-t border-white/20 mt-14 mb-6"></div>

        <!-- Bottom Bar: Copyright & Social Icons -->
        <div
          class="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p class="text-xs text-gray-300 font-light">
            {{ copyrightText }}
          </p>

          <!-- Social Media Icons -->
          <div class="flex items-center gap-3">
            <button
              type="button"
              @click="emit('social-click', 'x')"
              class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="X (Twitter)"
            >
              <X :size="16" />
            </button>
            <button
              type="button"
              @click="emit('social-click', 'linkedin')"
              class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin :size="16" />
            </button>
            <button
              type="button"
              @click="emit('social-click', 'facebook')"
              class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Facebook"
            >
              <Facebook :size="16" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped></style>

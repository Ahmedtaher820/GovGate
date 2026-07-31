<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
//#region Imports Icons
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
interface Props {
  companyName?: string
  bannerImage?: string
  avatarImage?: string
}

withDefaults(defineProps<Props>(), {
  companyName: 'Tawgeh services',
  bannerImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
  avatarImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80'
})
//#endregion

/***************************************
 **** Section Emits Declaration ********
 ***************************************/
//#region Emits
//#endregion

/***************************************
 **** Section Variables Declaration ****
 ***************************************/
//#region Variables
const socialIcons = [
  "lucide:facebook",
  "lucide:twitter",
  "lucide:instagram",
  "lucide:lamp-ceiling" // Placeholder for snapchat-like icon or similar if needed
]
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
  <div class="app-hero w-full bg-gray-50 py-6">
    <!-- Main Hero Banner Section -->
    <main class="mx-auto px-20 pb-8">
      <div class="relative w-full h-[360px] rounded-3xl overflow-hidden shadow-sm bg-slate-400">
        <!-- Background Banner Image with Overlay -->
        <NuxtImg src="/services/hero-bg.png" alt="Banner background" class="w-full h-full object-cover opacity-60 " />
        <div class="absolute inset-0 bg-slate-900 opacity-35"></div>
        <!-- Social Media Icons (Bottom Right) -->
        <div class="absolute bottom-6 right-6 flex items-center gap-3">
          <a href="#" v-for="(icon, index) in socialIcons" :key="index" class="w-9 h-9 rounded-full border border-white/60 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <Icon :name="icon" class="text-base" />
          </a>
        </div>

        <!-- Profile Avatar Box (Overlapping Bottom Left) -->
        <div class="absolute -bottom-4 left-0 flex items-end gap-4">
          <div class="relative">
            <div class="w-32 h-32 rounded-full bg-white p-1.5 shadow-xl flex items-center justify-center">
              <img :src="avatarImage" alt="Company Logo" class="w-full h-full rounded-full object-cover" />
            </div>
          </div>

          <div class="mb-6 flex flex-col">
            <div class="flex items-center gap-1.5">
              <h3 class="text-xl font-bold text-white drop-shadow-md">{{ companyName }}</h3>
              <Icon name="lucide:badge-check" class="text-xl bg-blue-500 text-white rounded-full" />
            </div>
            <!-- Coin / Badge Badges Row -->
            <div class="flex items-center gap-1.5 mt-1">
              <span class="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">₿</span>
              <span class="w-5 h-5 rounded-full bg-gray-400 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">₿</span>
              <span class="w-5 h-5 rounded-full bg-amber-700 text-white flex items-center justify-center text-[10px] font-bold shadow-xs">₿</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* Optional custom styling if needed beyond Tailwind */
</style>
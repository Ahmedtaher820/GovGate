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
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

//#endregion

/***************************************
 **** Section General Imports  *********
 **************************************/
//#region General Imports
import { ref, watch } from "vue";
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
const carouselApi = ref<CarouselApi>();
const currentSlide = ref(0);
const totalSlides = ref(3);

const carouselItems = [
  { id: 1, logo: "/auth-logo-2.svg", title: "Travelwise Platform" },
  { id: 2, logo: "/auth-logo-2.svg", title: "Discover Destinations" },
  { id: 3, logo: "/auth-logo-2.svg", title: "Plan Your Trips" },
];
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
watch(carouselApi, (api) => {
  if (!api) return;

  currentSlide.value = api.selectedScrollSnap();
  totalSlides.value = api.scrollSnapList().length;

  api.on("select", () => {
    currentSlide.value = api.selectedScrollSnap();
  });
});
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
function scrollTo(index: number) {
  carouselApi.value?.scrollTo(index);
}
//#endregion
</script>

<template>
  <div
    class="min-h-screen px-4 lg:px-28 w-full flex items-center justify-center"
  >
    <div
      class="w-full rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 gap-6"
    >
      <div
        class="hidden lg:flex relative rounded-2xl flex-col items-center justify-between max-h-[700px]"
      >
        <Carousel
          @set-api="(val) => (carouselApi = val)"
          class="w-full max-h-[700px] z-10"
          :plugins="[
            Autoplay({
              delay: 3000,
            }),
          ]"
        >
          <CarouselContent class="h-full">
            <CarouselItem
              v-for="item in carouselItems"
              :key="item.id"
              class="flex flex-col h-[700px] items-center justify-center"
            >
              <div class="w-full h-full flex items-center justify-center p-2">
                <img
                  :src="item.logo"
                  :alt="item.title"
                  class="w-full h-full object-contain rounded-2xl"
                />
              </div>
            </CarouselItem>
          </CarouselContent>
        </Carousel>

        <!-- Carousel Indicators -->
        <div class="flex items-center gap-2 z-10 cursor-pointer">
          <button
            v-for="(_, index) in totalSlides"
            :key="index"
            type="button"
            @click="scrollTo(index)"
            class="h-2 rounded-full transition-all duration-300 focus:outline-none"
            :class="
              currentSlide === index ? 'w-6 bg-white' : 'w-2 bg-purple-400/60'
            "
          ></button>
        </div>
      </div>

      <!-- Right Form Content Slot -->
      <div class="flex flex-col justify-center py-6">
        <slot />
      </div>
    </div>
  </div>
</template>

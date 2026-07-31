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
    id: 1,
    title: "Multiple Services",
    description:
      "Effort Tracker: Monitor your daily push with a single number that reflects your exertion level.",
    img: "services-1",
    smallImg: "passport",
    bottom: "-20px",
    right: "50%",
    height: "720px",
    bg: ` linear-gradient(
    180deg,
    transparent 40%,
    rgba(255, 171, 148, 0.2) 90%,
    rgba(255, 171, 148, 0.4) 100%
  ),
  #EBF0F8;`,
  },
  {
    id: 2,

    title: "Visa Renewal",
    description:
      "Discover what it takes to get a good night's rest by knowing your sleep stages and needs.",
    img: "services-2",
    smallImg: "time",
    bottom: "50%",
    right: "-50px",
    height: "740px",
    bg: `linear-gradient(
    180deg,
    transparent 40%,
    rgba(65, 94, 238, 0.2) 90%,
    rgba(65, 94, 238, 0.4) 100%
  ),
  #EBF0F8;`,
  },
  {
    id: 3,

    title: "Dubai Health Authority",
    description:
      "See if you're ready to tackle the day or if it's time to slow down and let your body recover.",
    img: "services-3",
    smallImg: "rest",
    bottom: "30%",
    right: "50%",
    height: "760px",
    bg: ` linear-gradient(
    180deg,
    transparent 40%,
    rgba(49, 206, 1, 0.2) 90%,
    rgba(49, 206, 1, 0.4) 100%
  ),
  #EBF0F8;`,
  },
]);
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
  <section
    class="flex flex-col items-center justify-center gap-4 text-center py-8 my-8"
  >
    <SharedOutlineButton />
    <div>
      <h2 class="text-[32px] font-bold">{{ t("services.header") }}</h2>
      <p class="text-textColor-800 text-[16px]">
        {{ t("services.description") }}
      </p>
    </div>
    <div class="grid grid-cols-12 gap-8 mt-4 text-start">
      <!-- Card 1 -->
      <div
        class="col-span-4 relative rounded-2xl px-12 pt-12 flex flex-col justify-between overflow-hidden"
        style="
          height: 720px;
          background:
            linear-gradient(
              180deg,
              transparent 40%,
              rgba(255, 171, 148, 0.2) 90%,
              rgba(255, 171, 148, 0.4) 100%
            ),
            #ebf0f8;
        "
      >
        <div>
          <h3 class="text-[32px] font-bold">Multiple Services</h3>
          <p class="w-1/2 mt-2 text-sm text-[#1F202599]">
            Effort Tracker: Monitor your daily push with a single number that
            reflects your exertion level.
          </p>
        </div>

        <div class="relative">
          <NuxtImg
            src="/services/services-1.png"
            class="w-[350px] object-contain"
          />

          <NuxtImg
            src="/services/passport.png"
            class="absolute bottom-[-20px] right-1/2 translate-x-1/2"
          />
        </div>
      </div>

      <!-- Card 2 -->
      <div
        class="col-span-4 relative rounded-2xl px-12 pt-12 flex flex-col justify-between"
        style="
          height: 740px;
          background:
            linear-gradient(
              180deg,
              transparent 40%,
              rgba(65, 94, 238, 0.2) 90%,
              rgba(65, 94, 238, 0.4) 100%
            ),
            #ebf0f8;
        "
      >
        <div>
          <h3 class="text-[32px] font-bold">Visa Renewal</h3>
          <p class="w-1/2 mt-2 text-sm text-[#1F202599]">
            Discover what it takes to get a <br> good night's rest by knowing <br> your
            sleep stages and needs.
          </p>
        </div>

        <div class="relative">
          <NuxtImg
            src="/services/services-2.png"
            class="w-[350px] object-contain"
          />

          <NuxtImg
            src="/services/time.png"
            class="absolute w-[160px] h-[225px] top-1/2 right-[70px] -translate-y-1/2"
          />
        </div>
      </div>

      <!-- Card 3 -->
      <div
        class="col-span-4 relative rounded-2xl px-12 pt-12 flex flex-col justify-between"
        style="
          height: 760px;
          background:
            linear-gradient(
              180deg,
              transparent 40%,
              rgba(49, 206, 1, 0.2) 90%,
              rgba(49, 206, 1, 0.4) 100%
            ),
            #ebf0f8;
        "
      >
        <div>
          <h3 class="text-[32px] font-bold">Dubai Health Authority</h3>
          <p class="w-1/2 mt-2 text-sm text-[#1F202599]">
            See if you're ready to tackle <br> the day or if it's time to <br> slow down
            and let your <br> body recover.
          </p>
        </div>

        <div class="relative">
          <NuxtImg
            src="/services/services-3.png"
            class="w-[350px] object-contain"
          />

          <NuxtImg
            src="/services/rest.png"
            class="absolute w-[90%] bottom-[21%] right-1/2 translate-x-1/2"
          />
        </div>
      </div>
    </div>
  </section>
</template>

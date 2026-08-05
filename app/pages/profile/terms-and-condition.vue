<!-- pages/terms.vue -->
<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 **************************************/
//#region Imports Icons
import { ShieldCheck } from "lucide-vue-next";
//#endregion

/***************************************
 **** Section i18n & Meta **************
 **************************************/
//#region i18n & Meta
const { t } = useI18n();

definePageMeta({
  layout: "profile",
});

useHead({
  title: computed(() => t("terms.title")),
});
//#endregion

/***************************************
 **** Section Variables & Interfaces ***
 **************************************/
//#region Variables
const termsContent = computed(() => [
  {
    id: 1,
    title: t("terms.sections.acceptance.title"),
    content: t("terms.sections.acceptance.content"),
  },
  {
    id: 2,
    title: t("terms.sections.useOfServices.title"),
    content: t("terms.sections.useOfServices.content"),
  },
  {
    id: 3,
    title: t("terms.sections.docSubmission.title"),
    content: t("terms.sections.docSubmission.content"),
  },
  {
    id: 4,
    title: t("terms.sections.pricing.title"),
    content: t("terms.sections.pricing.content"),
  },
  {
    id: 5,
    title: t("terms.sections.delivery.title"),
    content: t("terms.sections.delivery.content"),
  },
  {
    id: 6,
    title: t("terms.sections.ip.title"),
    content: t("terms.sections.ip.content"),
  },
  {
    id: 7,
    title: t("terms.sections.governingLaw.title"),
    content: t("terms.sections.governingLaw.content"),
  },
]);
//#endregion
</script>

<template>
  <div class="space-y-6">
    <!-- Top Header Banner -->
    <div
      class="bg-gradient-to-r from-[#5E24A5] via-[#6d2bbd] to-[#7f32dc] text-white rounded-3xl overflow-hidden relative shadow-xs"
    >
      <div
        class="absolute -right-8 -top-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"
      ></div>
      <div
        class="absolute right-1/3 -bottom-10 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none"
      ></div>

      <!-- Banner Title Area -->
      <div class="p-6 sm:p-8 relative z-10">
        <h1 class="text-2xl sm:text-3xl font-bold">
          {{ $t("terms.title") }}
        </h1>
        <p class="text-xs text-purple-200 mt-1.5 font-medium">
          {{ $t("legalCommon.lastUpdated") }}
        </p>
      </div>

      <!-- Sub-Bar Notice -->
      <div
        class="bg-white/90 backdrop-blur-md px-6 sm:px-8 py-3 text-[#5E24A5] text-xs font-semibold flex items-center gap-2 border-t border-white/20"
      >
        <ShieldCheck :size="16" class="shrink-0" />
        <span>{{ $t("legalCommon.notice") }}</span>
      </div>
    </div>

    <!-- Main Terms Content Body -->
    <div
      class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs space-y-6"
    >
      <div
        v-for="(section, index) in termsContent"
        :key="section.id"
        class="space-y-2"
        :class="{
          'pb-6 border-b border-gray-100': index !== termsContent.length - 1,
        }"
      >
        <h2 class="text-sm sm:text-base font-bold text-gray-900">
          {{ section.title }}
        </h2>
        <p
          class="text-xs sm:text-[13px] text-gray-500 leading-relaxed font-normal"
        >
          {{ section.content }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
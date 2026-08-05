<!-- pages/refund-policy.vue -->
<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
//#region Imports Icons
import { ShieldCheck } from "lucide-vue-next";
//#endregion

/***************************************
 **** Section Variables & Interfaces ***
 ***************************************/
//#region Variables
interface PolicySection {
  id: number;
  title: string;
  content: string;
}

const policyContent: PolicySection[] = [
  {
    id: 1,
    title: "Overview",
    content:
      "At Tas-Heel, we are committed to ensuring your satisfaction with our government services. This Refund Policy outlines the circumstances under which refunds are available and the process for requesting them.",
  },
  {
    id: 2,
    title: "Service Fee Refunds",
    content:
      "Tas-Heel's service fee (separate from government fees) is fully refundable if: (a) the application was rejected due to an error made by Tas-Heel processing staff; (b) the service cannot be completed due to circumstances within Tas-Heel's control; (c) a duplicate request was submitted. Requests must be submitted within 30 days.",
  },
  {
    id: 3,
    title: "Government Fee Refunds",
    content:
      "Government fees paid to UAE federal or local authorities are non-refundable once submitted to the relevant government entity, including fees paid to the Ministry of Interior, Dubai Economy, DIFC, and other regulatory bodies.",
  },
  {
    id: 4,
    title: "How to Request a Refund",
    content:
      "Contact our support team through the platform with your request ID and reason for the refund. Our team will review within 3 business days. Approved refunds will be processed within 7–14 business days to the original payment method.",
  },
  {
    id: 5,
    title: "Non-Refundable Circumstances",
    content:
      "Refunds will not be issued if: (a) the customer provided incorrect information; (b) the customer changes their mind after the application has been submitted; (c) the application was rejected due to the customer failing eligibility requirements; (d) the customer fails to respond to documentation requests.",
  },
];
//#endregion

/***************************************
 **** Section Meta Declaration  ******
 ***************************************/
//#region Meta
definePageMeta({
  layout: "profile",
});
useHead({
  title: "Refund Policy",
});
//#endregion
</script>

<template>
  <div class=" space-y-6">
    <!-- Top Header Banner -->
    <div
      class="bg-gradient-to-r from-[#5E24A5] via-[#6d2bbd] to-[#7f32dc] text-white rounded-3xl overflow-hidden relative shadow-xs"
    >
      <!-- Decorative Background Circles -->
      <div
        class="absolute -right-8 -top-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"
      ></div>
      <div
        class="absolute right-1/3 -bottom-10 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none"
      ></div>

      <!-- Banner Title Area -->
      <div class="p-6 sm:p-8 relative z-10">
        <h1 class="text-2xl sm:text-3xl font-bold">Refund Policy</h1>
        <p class="text-xs text-purple-200 mt-1.5 font-medium">
          Last updated: July 1, 2026
        </p>
      </div>

      <!-- Sub-Bar Notice -->
      <div
        class="bg-white/90 backdrop-blur-md px-6 sm:px-8 py-3 text-[#5E24A5] text-xs font-semibold flex items-center gap-2 border-t border-white/20"
      >
        <ShieldCheck :size="16" class="shrink-0" />
        <span
          >This document is legally binding for all users of the Tas-Heel
          platform.</span
        >
      </div>
    </div>

    <!-- Main Content Body -->
    <div
      class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs space-y-6"
    >
      <div
        v-for="(section, index) in policyContent"
        :key="section.id"
        class="space-y-2"
        :class="{
          'pb-6 border-b border-gray-100': index !== policyContent.length - 1,
        }"
      >
        <h2 class="text-sm sm:text-base font-bold text-gray-900">
          {{ section.title }}
        </h2>
        <p
          class="text-sm w-[80%] text-gray-500 leading-7 font-normal"
        >
          {{ section.content }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

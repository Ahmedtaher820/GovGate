<!-- pages/terms.vue -->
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
interface TermSection {
  id: number;
  title: string;
  content: string;
}

const termsContent: TermSection[] = [
  {
    id: 1,
    title: "1. Acceptance of Terms",
    content:
      "By accessing and using the Tas-Heel government services marketplace, you agree to be bound by these Terms and Conditions, all applicable laws and regulations of the United Arab Emirates, and you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using this service.",
  },
  {
    id: 2,
    title: "2. Use of Services",
    content:
      "The Tas-Heel platform provides a marketplace for government-related services in the UAE. Users may browse available services, submit documentation, and track the status of their requests. You agree to provide accurate, current, and complete information during the registration and request submission process.",
  },
  {
    id: 3,
    title: "3. Document Submission",
    content:
      "By uploading documents to Tas-Heel, you confirm that you are legally authorized to submit these documents on behalf of yourself or the organization named in the request. All submitted documents are handled in accordance with our Privacy Policy and applicable UAE data protection regulations.",
  },
  {
    id: 4,
    title: "4. Pricing and Payment",
    content:
      "All service fees are quoted in UAE Dirhams (AED) and are inclusive of applicable government fees unless stated otherwise. Prices are subject to change based on updated government fee schedules. Payment is processed securely through approved payment gateways.",
  },
  {
    id: 5,
    title: "5. Service Delivery",
    content:
      "Estimated delivery timelines are provided as guidance only. Actual processing times may vary depending on government authority schedules, documentation completeness, and regulatory requirements. Tas-Heel is not liable for delays caused by government authorities or force majeure events.",
  },
  {
    id: 6,
    title: "6. Intellectual Property",
    content:
      "All content on the Tas-Heel platform, including but not limited to text, graphics, logos, and software, is the property of GOVGATE and is protected by applicable intellectual property laws.",
  },
  {
    id: 7,
    title: "7. Governing Law",
    content:
      "These Terms and Conditions are governed by the laws of the United Arab Emirates. Any disputes arising from the use of Tas-Heel shall be subject to the exclusive jurisdiction of the courts of Dubai, UAE.",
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
  title: "Terms & Conditions",
});
//#endregion
</script>

<template>
  <div class="space-y-6">
    <!-- Top Header Banner -->
    <div class="bg-gradient-to-r from-[#5E24A5] via-[#6d2bbd] to-[#7f32dc] text-white rounded-3xl overflow-hidden relative shadow-xs">
      <!-- Decorative Background Circles -->
      <div class="absolute -right-8 -top-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
      <div class="absolute right-1/3 -bottom-10 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none"></div>

      <!-- Banner Title Area -->
      <div class="p-6 sm:p-8 relative z-10">
        <h1 class="text-2xl sm:text-3xl font-bold">Terms & Conditions</h1>
        <p class="text-xs text-purple-200 mt-1.5 font-medium">Last updated: July 1, 2026</p>
      </div>

      <!-- Sub-Bar Notice -->
      <div class="bg-white/90 backdrop-blur-md px-6 sm:px-8 py-3 text-[#5E24A5] text-xs font-semibold flex items-center gap-2 border-t border-white/20">
        <ShieldCheck :size="16" class="shrink-0" />
        <span>This document is legally binding for all users of the Tas-Heel platform.</span>
      </div>
    </div>

    <!-- Main Terms Content Body -->
    <div class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs space-y-6">
      <div
        v-for="(section, index) in termsContent"
        :key="section.id"
        class="space-y-2"
        :class="{ 'pb-6 border-b border-gray-100': index !== termsContent.length - 1 }"
      >
        <h2 class="text-sm sm:text-base font-bold text-gray-900">
          {{ section.title }}
        </h2>
        <p class="text-xs sm:text-[13px] text-gray-500 leading-relaxed font-normal">
          {{ section.content }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
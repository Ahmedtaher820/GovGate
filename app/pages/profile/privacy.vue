<!-- pages/privacy.vue -->
<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
//#region Imports Icons
import { ShieldCheck } from "lucide-vue-next";
//#endregion

/***************************************
 **** Section Meta Declaration  ******
 ***************************************/
//#region Meta
definePageMeta({
  layout: "profile",
});
useHead({
  title: "Privacy Policy",
});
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

const privacyContent: PolicySection[] = [
  {
    id: 1,
    title: "1. Information We Collect",
    content:
      "Tas-Heel collects personal information you provide when creating an account or submitting a service request: full name, Emirates ID, passport information, contact details, address, and uploaded identity documents. We also collect usage data such as pages visited, time spent, and device information.",
  },
  {
    id: 2,
    title: "2. How We Use Your Information",
    content:
      "We use your personal information exclusively to process your government service requests, communicate about request status, improve our platform, comply with UAE legal requirements, and prevent fraud. We do not sell your personal information to third parties.",
  },
  {
    id: 3,
    title: "3. Document Security",
    content:
      "All documents uploaded to Tas-Heel are encrypted using 256-bit AES encryption in transit and at rest. Documents are stored on secure servers within the UAE in compliance with data residency requirements. Access is strictly limited to authorized staff and government officials.",
  },
  {
    id: 4,
    title: "4. Data Retention",
    content:
      "We retain your personal information and documents for 5 years from the date of your last transaction, per UAE regulatory requirements. After this period, your data is securely deleted. You may request deletion at any time, subject to legal retention obligations.",
  },
  {
    id: 5,
    title: "5. Your Rights",
    content:
      "Under UAE data protection regulations, you have the right to access your data, request correction of inaccurate data, request deletion, withdraw consent for processing, and file a complaint with the relevant UAE data protection authority.",
  },
  {
    id: 6,
    title: "6. Cookies",
    content:
      "Tas-Heel uses essential cookies to maintain your session and preferences. We also use analytics cookies to understand platform usage in aggregate. You may disable non-essential cookies through your browser settings.",
  },
  {
    id: 7,
    title: "7. Contact Us",
    content:
      "If you have questions about this Privacy Policy, contact our Data Protection Officer at privacy@govgate.ae or write to GOVGATE FZ-LLC, Dubai Internet City, Dubai, UAE.",
  },
];
//#endregion
</script>

<template>
  <div class=" space-y-6">
    <!-- Top Header Banner -->
    <div
      class="bg-gradient-to-r from-[#5E24A5] via-[#6d2bbd] to-[#7f32dc] text-white rounded-3xl overflow-hidden relative shadow-xs"
    >
      <!-- Background Circles -->
      <div
        class="absolute -right-8 -top-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"
      ></div>
      <div
        class="absolute right-1/3 -bottom-10 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none"
      ></div>

      <!-- Header Content -->
      <div class="p-6 sm:p-8 relative z-10">
        <h1 class="text-2xl sm:text-3xl font-bold">Privacy Policy</h1>
        <p class="text-xs text-purple-200 mt-1.5 font-medium">
          Last updated: July 1, 2026
        </p>
      </div>
i
      <!-- Legal Sub-bar -->
      <div
        class="bg-white/90 backdrop-blur-md px-6 sm:px-8 py-3 text-[#5E24A5] text-xs font-semibold flex items-center gap-2 border-t border-white/20"
      >
        <ShieldCheck :size="16" class="shrink-0" />
        <span>This document is legally binding for all users of the Tas-Heel platform.</span>
      </div>
    </div>

    <!-- Main Section Body -->
    <div
      class="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs space-y-6"
    >
      <div
        v-for="(section, index) in privacyContent"
        :key="section.id"
        class="space-y-2"
        :class="{
          'pb-6 border-b border-gray-100': index !== privacyContent.length - 1,
        }"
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
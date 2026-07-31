<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
import { Check } from "lucide-vue-next";

/***************************************
 **** Section Imports Components *******
 ***************************************/
import { Button } from "@/components/ui/button";

/***************************************
 **** Section Meta Declaration ******
 ***************************************/
//#region Meta
definePageMeta({
  layout: "service",
});
useHead({
  title: 'Thanks',
})
//#endregion

/***************************************
 **** Section Emits Declaration ********
 ***************************************/


</script>

<template>
  <div class="min-h-[60vh] flex items-center justify-center px-6">
    <div class="w-full max-w-md bg-white p-10 rounded-3xl  text-center space-y-6">
      
      <!-- Success Icon -->
      <div class="w-24 h-24 bg-[#5E24A5] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
        <Check :size="48" :stroke-width="3" />
      </div>

      <!-- Text Content -->
      <div class="space-y-2">
        <h1 class="text-2xl font-bold text-gray-900 tracking-tight">
          Thank you for your request!
        </h1>
        <p class="text-sm font-light text-gray-800">
          Supplier will contact you shortly
        </p>
      </div>

      <!-- Action Button -->
      <div class="pt-2">
        <Button 
          @click="navigateTo('/services/')"
          class="h-12 w-full bg-[#5E24A5] hover:bg-[#5E24A5]/90 text-white font-bold py-3.5 rounded-2xl shadow-md transition-all text-base"
        >
          Continue Reserve
        </Button>
      </div>

    </div>
  </div>
</template>

<style scoped></style>
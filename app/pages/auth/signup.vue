<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 **************************************/
//#region Imports Icons
import { Eye, EyeOff, Loader2 } from "lucide-vue-next";
//#endregion

/***************************************
 **** Section Imports Components *******
 **************************************/
//#region Imports Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
//#endregion

/***************************************
 **** Section General Imports  *********
 **************************************/
//#region General Imports
import { ref } from "vue";
import api from "@/composables/useApi";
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
const fullName = ref("David Goliath");
const email = ref("");
const password = ref("");
const showPassword = ref(false);
const isLoading = ref(false);
const errorMessage = ref("");
//#endregion

/***************************************
 **** Section Meta Declaration  ******
 **************************************/
//#region Meta
definePageMeta({
  layout: "auth",
});
useHead({
  title: 'SignUp',
})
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
const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

const handleSignup = async () => {
  try {
    isLoading.value = true;
    errorMessage.value = "";

    const response = await api.post("/auth/register", {
      name: fullName.value,
      email: email.value,
      password: password.value,
    });

    if (response.data?.token) {
      localStorage.setItem("access_token", response.data.token);
      // Redirect to dashboard or onboarding
    }
  } catch (error: any) {
    errorMessage.value =
      error.response?.data?.message ||
      "Failed to create account. Please try again.";
  } finally {
    isLoading.value = false;
  }
};
//#endregion
</script>

<template>
  <div>
    <div class="w-full mx-auto space-y-6">
      <!-- Header -->
      <div class="space-y-5">
        <h1
          class="text-3xl font-bold tracking-tight text-gray-900 leading-snug"
        >
          Create your account with us <br />
          below
        </h1>
        <p class="text-base">
          Already have an account?
          <span
            class="text-primary-800 cursor-pointer inline-block font-semibold underline"
            @click="navigateTo('/auth/login')"
            >Login</span
          >
        </p>
      </div>

      <!-- Error Feedback -->
      <div
        v-if="errorMessage"
        class="p-3 text-xs text-red-600 bg-red-50 rounded-lg border border-red-200"
      >
        {{ errorMessage }}
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSignup" class="pt-2 mb-10">
        <div class="space-y-4">
          <!-- Full Name Input -->
          <div class="space-y-1.5">
            <Label for="fullName" class="text-xs font-semibold text-gray-600"
              >Full Name</Label
            >
            <Input
              id="fullName"
              type="text"
              v-model="fullName"
              placeholder="Enter your full name"
              class="h-11 rounded-lg border-gray-300 focus-visible:ring-primary-600"
              required
            />
          </div>

          <!-- Email Address Input -->
          <div class="space-y-1.5">
            <Label for="email" class="text-xs font-semibold text-gray-600"
              >Email Address</Label
            >
            <Input
              id="email"
              type="email"
              v-model="email"
              placeholder="Enter your email address"
              class="h-11 rounded-lg border-gray-300 focus-visible:ring-primary-600"
              required
            />
          </div>

          <!-- Password Input -->
          <div class="space-y-1.5">
            <Label for="password" class="text-xs font-semibold text-gray-600"
              >Password</Label
            >
            <div class="relative">
              <Input
                id="password"
                :type="showPassword ? 'text' : 'password'"
                v-model="password"
                placeholder="Create your password"
                class="h-11 rounded-lg border-gray-300 pr-10 focus-visible:ring-primary-600"
                required
              />
              <button
                type="button"
                @click="togglePasswordVisibility"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <EyeOff v-if="showPassword" class="w-4 h-4" />
                <Eye v-else class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <!-- Submit Button -->
        <Button
          type="submit"
          :disabled="isLoading"
          class="w-full h-11 bg-primary-700 hover:bg-primary-800 text-white rounded-xl mt-10"
        >
          <Loader2 v-if="isLoading" class="w-4 h-4 mr-2 animate-spin" />
          {{ isLoading ? "Creating Account..." : "Create Account" }}
        </Button>
      </form>
    </div>
  </div>
</template>

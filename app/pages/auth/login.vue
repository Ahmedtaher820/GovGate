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
 **** Section General Imports **********
 **************************************/
//#region General Imports
import { ref } from "vue";
import { useForm, useField } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import * as z from "zod";
import { googleTokenLogin } from "vue3-google-login";
import api from "@/composables/useAuthApi";
//#endregion

/***************************************
 **** Section i18n & Meta **************
 **************************************/
//#region Meta & i18n
const { t } = useI18n();

definePageMeta({
  layout: "auth",
});

useHead({
  title: t("auth.login.title"),
});
//#endregion

/***************************************
 **** Section Variables & Validation ***
 **************************************/
//#region Validation Schema
const validationSchema = toTypedSchema(
  z.object({
    email: z
      .string()
      .min(1, t("auth.validation.email_required"))
      .email(t("auth.validation.email_invalid")),
    password: z
      .string()
      .min(6, t("auth.validation.password_min")),
  })
);

const { handleSubmit, errors } = useForm({
  validationSchema,
  initialValues: {
    email: "ahmed.doe@gmail.com",
    password: "",
  },
});

const { value: email } = useField<string>("email");
const { value: password } = useField<string>("password");

const showPassword = ref(false);
const isLoading = ref(false);
const errorMessage = ref("");
//#endregion

/***************************************
 **** Section Functions Declaration ****
 **************************************/
//#region Functions
const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

const handleLogin = handleSubmit(async (values) => {
  try {
    isLoading.value = true;
    errorMessage.value = "";

    const formData = new FormData();
    formData.append("email", values.email);
    formData.append("password", values.password);
    formData.append("google_token", '21211ss');

    const response = await api.post("/login", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (response.data?.token) {
      localStorage.setItem("access_token", response.data.token);
      navigateTo("/dashboard");
    }
  } catch (error: any) {
    errorMessage.value =
      error.response?.data?.message || "Login failed. Please check your credentials.";
  } finally {
    isLoading.value = false;
  }
});

const handleGoogleLogin = async () => {
  try {
    const response = await googleTokenLogin();
    if (response?.access_token) {
      isLoading.value = true;

      const formData = new FormData();
      formData.append("google_token", response.access_token);

      const apiRes = await api.post("/login", formData);
      if (apiRes.data?.token) {
        localStorage.setItem("access_token", apiRes.data.token);
        navigateTo("/dashboard");
      }
    }
  } catch (error) {
    errorMessage.value = "Google login failed. Please try again.";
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
      <div>
        <h1 class="text-3xl font-bold tracking-tight text-gray-900">
          {{ $t('auth.login.title') }}
        </h1>
        <p class="text-base text-gray-500 mt-5">
          {{ $t('auth.login.subtitle') }}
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
      <form @submit.prevent="handleLogin" class="space-y-4">
        <!-- Email Input -->
        <div class="space-y-1.5">
          <Label for="email" class="text-xs font-semibold text-gray-600">
            {{ $t('auth.login.email') }}
          </Label>
          <Input
            id="email"
            type="email"
            v-model="email"
            :placeholder="$t('auth.login.email_placeholder')"
            class="h-11 rounded-lg border-gray-300 focus-visible:ring-purple-600"
          />
          <span v-if="errors.email" class="text-xs text-red-500">{{ errors.email }}</span>
        </div>

        <!-- Password Input -->
        <div class="space-y-1.5">
          <Label for="password" class="text-xs font-semibold text-gray-600">
            {{ $t('auth.login.password') }}
          </Label>
          <div class="relative">
            <Input
              id="password"
              :type="showPassword ? 'text' : 'password'"
              v-model="password"
              :placeholder="$t('auth.login.password_placeholder')"
              class="h-11 rounded-lg border-gray-300 pr-10 focus-visible:ring-purple-600"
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
          <span v-if="errors.password" class="text-xs text-red-500">{{ errors.password }}</span>
        </div>

        <!-- Submit Button -->
        <Button
          type="submit"
          :disabled="isLoading"
          class="w-full h-11 bg-purple-700 hover:bg-purple-800 text-white rounded-xl"
        >
          <Loader2 v-if="isLoading" class="w-4 h-4 mr-2 animate-spin" />
          {{ isLoading ? $t('auth.login.submitting') : $t('auth.login.submit') }}
        </Button>
      </form>

      <!-- Bottom Redirect -->
      <div class="text-center text-xs text-gray-600">
        {{ $t('auth.login.dont_have_account') }}
        <span
          class="text-purple-700 font-semibold underline inline-block cursor-pointer ms-1"
          @click="navigateTo('/auth/signup')"
        >
          {{ $t('auth.login.signup') }}
        </span>
      </div>

      <!-- Divider -->
      <div class="relative my-4">
        <div class="absolute inset-0 flex items-center">
          <span class="w-full border-t border-gray-200" />
        </div>
        <div class="relative flex justify-center text-xs">
          <span class="bg-white px-3 text-gray-400">
            {{ $t('auth.login.or_login_with') }}
          </span>
        </div>
      </div>

      <!-- Social Logins -->
      <div class="grid grid-cols-3 gap-3">
        <Button
          variant="outline"
          type="button"
          class="h-11 rounded-xl border-gray-200 hover:bg-gray-50"
        >
          <svg class="w-5 h-5 text-blue-600 fill-current" viewBox="0 0 24 24">
            <path
              d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
            />
          </svg>
        </Button>
        <Button
          variant="outline"
          type="button"
          @click="handleGoogleLogin"
          class="h-11 rounded-xl border-gray-200 hover:bg-gray-50"
        >
          <svg class="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
        </Button>
        <Button
          variant="outline"
          type="button"
          class="h-11 rounded-xl border-gray-200 hover:bg-gray-50"
        >
          <svg class="w-5 h-5 fill-current text-black" viewBox="0 0 24 24">
            <path
              d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.62-.75 1.04-1.8 0.93-2.85-.9.04-2 .6-2.64 1.35-.57.66-1.06 1.74-.93 2.77 1.01.08 2.03-.52 2.64-1.27z"
            />
          </svg>
        </Button>
      </div>
    </div>
  </div>
</template>
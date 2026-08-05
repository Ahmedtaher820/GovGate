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
import { VueTelInput } from "vue-tel-input";
import "vue-tel-input/vue-tel-input.css";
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
  title: t("auth.signup.title"),
});
//#endregion

/***************************************
 **** Section Variables & Validation ***
 **************************************/
//#region Validation Schema
const validationSchema = toTypedSchema(
  z
    .object({
      name: z.string().min(1, t("auth.validation.name_required")),
      email: z.string().email(t("auth.validation.email_invalid")),
      phone: z.string().min(6, t("auth.validation.phone_required")),
      whatsapp: z.string().min(6, t("auth.validation.whatsapp_required")),
      password: z.string().min(6, t("auth.validation.password_min")),
      confirm_pass: z
        .string()
        .min(1, t("auth.validation.confirm_password_required")),
      google_token: z.string().optional(),
    })
    .refine((data) => data.password === data.confirm_pass, {
      message: t("auth.validation.confirm_password_match"),
      path: ["confirm_pass"],
    })
);

const { handleSubmit, errors, setFieldValue } = useForm({
  validationSchema,
  initialValues: {
    name: "",
    email: "",
    phone: "",
    whatsapp: "",
    password: "",
    confirm_pass: "",
    google_token: "",
  },
});

const { value: name } = useField<string>("name");
const { value: email } = useField<string>("email");
const { value: phone } = useField<string>("phone");
const { value: whatsapp } = useField<string>("whatsapp");
const { value: password } = useField<string>("password");
const { value: confirm_pass } = useField<string>("confirm_pass");
const { value: google_token } = useField<string>("google_token");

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

const handleSignup = handleSubmit(async (values) => {
  try {
    isLoading.value = true;
    errorMessage.value = "";

    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("email", values.email);
    formData.append("phone", values.phone.replace(/\s+/g, ""));
    formData.append("password", values.password);
    formData.append("confirm_pass", values.confirm_pass);
    formData.append("whatsapp", values.whatsapp.replace(/\s+/g, ""));
    formData.append("google_token", values.google_token || "");

    const response = await api.post("/auth/register", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (response.data?.token) {
      localStorage.setItem("access_token", response.data.token);
      navigateTo("/");
    }
  } catch (error: any) {
    errorMessage.value =
      error.response?.data?.message ||
      "Failed to create account. Please try again.";
  } finally {
    isLoading.value = false;
  }
});

const handleGoogleLogin = async () => {
  try {
    const response = await googleTokenLogin();
    if (response?.access_token) {
      setFieldValue("google_token", response.access_token);
    }
  } catch (error) {
    errorMessage.value = "Google Authentication Failed";
  }
};
//#endregion
</script>

<template>
  <div>
    <div class="w-full mx-auto space-y-3">
      <!-- Header -->
      <div class="space-y-3">
        <h1
          class="text-3xl font-bold tracking-tight text-gray-900 leading-snug"
        >
          {{ $t('auth.signup.title') }}
        </h1>
        <p class="text-base">
          {{ $t('auth.signup.already_have_account') }}
          <span
            class="text-primary-800 cursor-pointer inline-block font-semibold underline ms-1"
            @click="navigateTo('/auth/login')"
          >
            {{ $t('auth.signup.login') }}
          </span>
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
            <Label for="fullName" class="text-xs font-semibold text-gray-600">
              {{ $t('auth.signup.full_name') }}
            </Label>
            <Input
              id="fullName"
              type="text"
              v-model="name"
              :placeholder="$t('auth.signup.full_name_placeholder')"
              class="h-11 rounded-lg border-gray-300 focus-visible:ring-primary-600"
            />
            <span v-if="errors.name" class="text-xs text-red-500">{{
              errors.name
            }}</span>
          </div>

          <!-- Email Address Input -->
          <div class="space-y-1.5">
            <Label for="email" class="text-xs font-semibold text-gray-600">
              {{ $t('auth.signup.email') }}
            </Label>
            <Input
              id="email"
              type="email"
              v-model="email"
              :placeholder="$t('auth.signup.email_placeholder')"
              class="h-11 rounded-lg border-gray-300 focus-visible:ring-primary-600"
            />
            <span v-if="errors.email" class="text-xs text-red-500">{{
              errors.email
            }}</span>
          </div>

          <!-- Phone Number Input -->
          <div class="space-y-1.5">
            <Label class="text-xs font-semibold text-gray-600">
              {{ $t('auth.signup.phone') }}
            </Label>
            <vue-tel-input
              v-model="phone"
              mode="international"
              class="custom-tel-input rounded-lg border-gray-300 h-11"
            ></vue-tel-input>
            <span v-if="errors.phone" class="text-xs text-red-500">{{
              errors.phone
            }}</span>
          </div>

          <!-- WhatsApp Number Input -->
          <div class="space-y-1.5">
            <Label class="text-xs font-semibold text-gray-600">
              {{ $t('auth.signup.whatsapp') }}
            </Label>
            <vue-tel-input
              v-model="whatsapp"
              mode="international"
              class="custom-tel-input rounded-lg border-gray-300 h-11"
            ></vue-tel-input>
            <span v-if="errors.whatsapp" class="text-xs text-red-500">{{
              errors.whatsapp
            }}</span>
          </div>

          <!-- Password Input -->
          <div class="space-y-1.5">
            <Label for="password" class="text-xs font-semibold text-gray-600">
              {{ $t('auth.signup.password') }}
            </Label>
            <div class="relative">
              <Input
                id="password"
                :type="showPassword ? 'text' : 'password'"
                v-model="password"
                :placeholder="$t('auth.signup.password_placeholder')"
                class="h-11 rounded-lg border-gray-300 pr-10 focus-visible:ring-primary-600"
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
            <span v-if="errors.password" class="text-xs text-red-500">{{
              errors.password
            }}</span>
          </div>

          <!-- Confirm Password Input -->
          <div class="space-y-1.5">
            <Label for="confirm_pass" class="text-xs font-semibold text-gray-600">
              {{ $t('auth.signup.confirm_password') }}
            </Label>
            <Input
              id="confirm_pass"
              :type="showPassword ? 'text' : 'password'"
              v-model="confirm_pass"
              :placeholder="$t('auth.signup.confirm_password_placeholder')"
              class="h-11 rounded-lg border-gray-300 focus-visible:ring-primary-600"
            />
            <span v-if="errors.confirm_pass" class="text-xs text-red-500">{{
              errors.confirm_pass
            }}</span>
          </div>
        </div>

        <!-- Google Login Action -->
        <Button
          type="button"
          variant="outline"
          @click="handleGoogleLogin"
          class="w-full h-11 mt-6 border-gray-300 flex items-center justify-center gap-2"
        >
          <span>{{ $t('auth.signup.google_btn') }}</span>
          <span v-if="google_token" class="text-xs text-green-600 font-medium">
            {{ $t('auth.signup.token_attached') }}
          </span>
        </Button>

        <!-- Submit Button -->
        <Button
          type="submit"
          :disabled="isLoading"
          class="w-full h-11 bg-primary-700 hover:bg-primary-800 text-white rounded-xl mt-6"
        >
          <Loader2 v-if="isLoading" class="w-4 h-4 mr-2 animate-spin" />
          {{ isLoading ? $t('auth.signup.submitting') : $t('auth.signup.submit') }}
        </Button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.custom-tel-input {
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
}
.custom-tel-input:focus-within {
  border-color: #4f46e5;
}
</style>
<!-- ProfilePage.vue -->
<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 **************************************/
//#region Imports Icons
import { Pencil, Loader2, Camera } from "lucide-vue-next";
//#endregion

/***************************************
 **** Section Imports Components *******
 **************************************/
//#region Imports Components
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { VueTelInput } from "vue-tel-input";
import "vue-tel-input/vue-tel-input.css";
//#endregion

/***************************************
 **** Section General Imports **********
 **************************************/
//#region General Imports
import { ref, computed, nextTick } from "vue";
import { useForm, useField } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import * as z from "zod";
import api from "@/composables/useApi";
//#endregion

/***************************************
 **** Section i18n & Emits *************
 **************************************/
//#region i18n & Emits
const { t } = useI18n();

const emit = defineEmits<{
  (e: "update-success", responseData: any): void;
}>();
//#endregion

/***************************************
 **** Section Variables & Validation ***
 **************************************/
//#region Variables & Validation
const isLoading = ref(false);
const errorMessage = ref("");
const successMessage = ref("");
const imagePreview = ref<string | null>(null);

// Editable field toggle states
const disabledFields = ref<Record<string, boolean>>({
  name: true,
  email: true,
  phone: true,
  whatsapp: true,
});

const inputRefs = ref<Record<string, HTMLInputElement | null>>({});

// Dynamic validation schema using translations
const profileSchema = computed(() =>
  toTypedSchema(
    z.object({
      name: z.string().min(2, t("profilePage.validation.nameMin")),
      email: z
        .string()
        .min(1, t("profilePage.validation.emailRequired"))
        .email(t("profilePage.validation.emailInvalid")),
      phone: z.string().min(6, t("profilePage.validation.phoneRequired")),
      whatsapp: z.string().min(6, t("profilePage.validation.whatsappRequired")),
      image: z.any().optional(),
    })
  )
);

const { handleSubmit, setFieldValue } = useForm({
  validationSchema: profileSchema,
  initialValues: {
    name: "hamdy",
    email: "ha@yahoo.com",
    phone: "01095954068",
    whatsapp: "5145151",
    image: null,
  },
});

const { value: phone } = useField<string>("phone");
const { value: whatsapp } = useField<string>("whatsapp");
//#endregion

/***************************************
 **** Section Meta Declaration *********
 **************************************/
//#region Meta
definePageMeta({
  layout: "profile",
});

useHead({
  title: computed(() => t("profilePage.title")),
});
//#endregion

/***************************************
 **** Section Functions Declaration ****
 **************************************/
//#region Functions
function setInputRef(el: any, fieldName: string) {
  if (el) {
    inputRefs.value[fieldName] = el.$el || el;
  }
}

async function toggleField(fieldName: string) {
  disabledFields.value[fieldName] = !disabledFields.value[fieldName];

  if (!disabledFields.value[fieldName]) {
    await nextTick();
    inputRefs.value[fieldName]?.focus();
  }
}

function handleImageChange(event: Event) {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    const file = target.files[0];
    setFieldValue("image", file);
    imagePreview.value = URL.createObjectURL(file);
  }
}

const onSubmit = handleSubmit(async (values) => {
  try {
    isLoading.value = true;
    errorMessage.value = "";
    successMessage.value = "";

    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("email", values.email);
    formData.append("phone", values.phone ? values.phone.replace(/\s+/g, "") : "");
    formData.append("whatsapp", values.whatsapp ? values.whatsapp.replace(/\s+/g, "") : "");

    if (values.image instanceof File) {
      formData.append("image", values.image);
    }

    const response = await api.post(
      "https://governmentportal.ghinaanalshshama.com/api/edit_profile",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    successMessage.value = t("profilePage.messages.success");
    emit("update-success", response.data);
  } catch (error: any) {
    errorMessage.value =
      error.response?.data?.message || t("profilePage.messages.error");
  } finally {
    isLoading.value = false;
  }
});
//#endregion
</script>

<template>
  <form @submit.prevent="onSubmit" class="space-y-6">
    <!-- Header Title & Subtitle -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900 tracking-tight">
        {{ $t("profilePage.title") }}
      </h1>
      <p class="text-xs text-gray-500 mt-1">
        {{ $t("profilePage.subtitle") }}
      </p>
    </div>

    <!-- Alert Messages -->
    <div
      v-if="errorMessage"
      class="p-4 text-sm text-red-600 bg-red-50 rounded-2xl border border-red-200"
    >
      {{ errorMessage }}
    </div>

    <div
      v-if="successMessage"
      class="p-4 text-sm text-green-600 bg-green-50 rounded-2xl border border-green-200"
    >
      {{ successMessage }}
    </div>

    <!-- Profile Image Upload Section -->
    <div class="bg-white p-7 rounded-3xl border border-gray-100 shadow-xs flex items-center gap-6">
      <div class="relative w-24 h-24 rounded-full overflow-hidden bg-purple-50 border-2 border-purple-200 flex items-center justify-center shrink-0">
        <img
          v-if="imagePreview"
          :src="imagePreview"
          alt="Profile Preview"
          class="w-full h-full object-cover"
        />
        <Camera v-else class="w-8 h-8 text-purple-400" />
      </div>

      <div>
        <label
          for="image-upload"
          class="cursor-pointer inline-flex items-center justify-center px-4 py-2 bg-purple-50 text-purple-700 hover:bg-purple-100 text-xs font-semibold rounded-xl border border-purple-200 transition-colors"
        >
          {{ $t("profilePage.changePicture") }}
        </label>
        <input
          id="image-upload"
          type="file"
          accept="image/*"
          class="hidden"
          @change="handleImageChange"
        />
        <p class="text-xs text-gray-400 mt-2">{{ $t("profilePage.imageHint") }}</p>
      </div>
    </div>

    <!-- Information Section -->
    <div class="bg-white p-7 rounded-3xl border border-gray-100 shadow-xs space-y-5">
      <h2 class="text-lg font-bold text-gray-900">
        {{ $t("profilePage.sectionTitle") }}
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <!-- Name Field -->
        <FormField v-slot="{ componentField }" name="name">
          <FormItem class="space-y-1.5">
            <FormLabel class="text-xs font-semibold text-gray-700">
              {{ $t("profilePage.fields.name") }}
            </FormLabel>
            <FormControl>
              <div class="relative">
                <Input
                  v-bind="componentField"
                  :ref="(el) => setInputRef(el, 'name')"
                  type="text"
                  :disabled="disabledFields.name"
                  :class="[
                    'h-12 border-gray-200 text-gray-800 rounded-2xl px-4 text-sm font-medium ltr:pr-10 rtl:pl-10 focus-visible:ring-purple-500/20',
                    disabledFields.name ? 'bg-gray-50 opacity-70 cursor-not-allowed' : 'bg-white'
                  ]"
                />
                <button
                  type="button"
                  @click="toggleField('name')"
                  class="absolute ltr:right-3.5 rtl:left-3.5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-purple-700 transition-colors"
                >
                  <Pencil :size="18" />
                </button>
              </div>
            </FormControl>
            <FormMessage class="text-xs text-red-500" />
          </FormItem>
        </FormField>

        <!-- Email Field -->
        <FormField v-slot="{ componentField }" name="email">
          <FormItem class="space-y-1.5">
            <FormLabel class="text-xs font-semibold text-gray-700">
              {{ $t("profilePage.fields.email") }}
            </FormLabel>
            <FormControl>
              <div class="relative">
                <Input
                  v-bind="componentField"
                  :ref="(el) => setInputRef(el, 'email')"
                  type="email"
                  :disabled="disabledFields.email"
                  :class="[
                    'h-12 border-purple-200 text-purple-900 rounded-2xl px-4 text-sm font-medium ltr:pr-10 rtl:pl-10 focus-visible:ring-purple-500/20',
                    disabledFields.email ? 'bg-purple-50/40 opacity-70 cursor-not-allowed' : 'bg-purple-50/80'
                  ]"
                />
                <button
                  type="button"
                  @click="toggleField('email')"
                  class="absolute ltr:right-3.5 rtl:left-3.5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-purple-700 transition-colors"
                >
                  <Pencil :size="18" />
                </button>
              </div>
            </FormControl>
            <FormMessage class="text-xs text-red-500" />
          </FormItem>
        </FormField>

        <!-- Phone Field with vue-tel-input -->
        <FormField name="phone">
          <FormItem class="space-y-1.5">
            <FormLabel class="text-xs font-semibold text-gray-700">
              {{ $t("profilePage.fields.phone") }}
            </FormLabel>
            <FormControl>
              <div class="relative">
                <vue-tel-input
                  v-model="phone"
                  mode="international"
                  :disabled="disabledFields.phone"
                  class="custom-tel-input h-12 rounded-2xl border-gray-200"
                ></vue-tel-input>
                <button
                  type="button"
                  @click="toggleField('phone')"
                  class="absolute ltr:right-3.5 rtl:left-3.5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-purple-700 transition-colors z-10"
                >
                  <Pencil :size="18" />
                </button>
              </div>
            </FormControl>
            <FormMessage class="text-xs text-red-500" />
          </FormItem>
        </FormField>

        <!-- WhatsApp Field with vue-tel-input -->
        <FormField name="whatsapp">
          <FormItem class="space-y-1.5">
            <FormLabel class="text-xs font-semibold text-gray-700">
              {{ $t("profilePage.fields.whatsapp") }}
            </FormLabel>
            <FormControl>
              <div class="relative">
                <vue-tel-input
                  v-model="whatsapp"
                  mode="international"
                  :disabled="disabledFields.whatsapp"
                  class="custom-tel-input h-12 rounded-2xl border-gray-200"
                ></vue-tel-input>
                <button
                  type="button"
                  @click="toggleField('whatsapp')"
                  class="absolute ltr:right-3.5 rtl:left-3.5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-purple-700 transition-colors z-10"
                >
                  <Pencil :size="18" />
                </button>
              </div>
            </FormControl>
            <FormMessage class="text-xs text-red-500" />
          </FormItem>
        </FormField>
      </div>
    </div>

    <!-- Submit Button -->
    <div>
      <Button
        type="submit"
        :disabled="isLoading"
        class="bg-[#5E24A5] hover:bg-[#5E24A5]/90 text-white font-bold h-12 px-10 rounded-2xl shadow-md transition-all text-sm flex items-center justify-center gap-2"
      >
        <Loader2 v-if="isLoading" class="w-4 h-4 animate-spin" />
        {{ isLoading ? $t("profilePage.buttons.updating") : $t("profilePage.buttons.submit") }}
      </Button>
    </div>
  </form>
</template>

<style scoped>
.custom-tel-input {
  border: 1px solid #e5e7eb;
  background-color: #ffffff;
}
.custom-tel-input:focus-within {
  border-color: #a855f7;
}
.custom-tel-input[disabled] {
  background-color: #f9fafb;
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
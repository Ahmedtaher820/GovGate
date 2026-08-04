<!-- ProfilePage.vue -->
<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
//#region Imports Icons
import { Pencil, Calendar as CalendarIcon } from "lucide-vue-next";
//#endregion

/***************************************
 **** Section Imports Components *******
 ***************************************/
//#region Imports Components
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Calendar } from "~/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "~/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
//#endregion

/***************************************
 **** Section General Imports  *********
 ***************************************/
//#region General Imports
import { ref, nextTick } from "vue";
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import * as z from "zod";
import { DateFormatter, getLocalTimeZone, parseDate } from "@internationalized/date";
import { cn } from "~/lib/utils";
//#endregion

/***************************************
 **** Section Props Declaration  ******
 ***************************************/
//#region Props
//#endregion

/***************************************
 **** Section Emits Declaration ********
 ***************************************/
//#region Emits
const emit = defineEmits<{
  (e: "update-profile", values: Record<string, any>): void;
}>();
//#endregion

/***************************************
 **** Section Variables Declaration ****
 ***************************************/
//#region Variables
const df = new DateFormatter("en-US", {
  dateStyle: "medium",
});

// Map tracking disabled state for each editable field
const disabledFields = ref<Record<string, boolean>>({
  email: true,
  phoneNumber: true,
  firstName: true,
  lastName: true,
});

// Refs object to store references to input DOM elements
const inputRefs = ref<Record<string, HTMLInputElement | null>>({});

const profileSchema = toTypedSchema(
  z.object({
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    phoneNumber: z.string().min(8, "Phone number is required"),
    firstName: z.string().min(2, "First name must be at least 2 characters"),
    lastName: z.string().min(2, "Last name must be at least 2 characters"),
    nationality: z.string().min(1, "Please select a nationality"),
    birthday: z.string().min(1, "Birthday is required"),
    nationalId: z.string().optional(),
  })
);

const form = useForm({
  validationSchema: profileSchema,
  initialValues: {
    email: "Ahmed12@gmail.com",
    phoneNumber: "+966 45421 124",
    firstName: "Ahmed",
    lastName: "Hassan",
    nationality: "",
    birthday: "",
    nationalId: "**********",
  },
});
//#endregion

/***************************************
 **** Section Meta Declaration  ******
 ***************************************/
//#region Meta
definePageMeta({
  layout: "profile",
});
useHead({
  title: "profile",
});
//#endregion

/***************************************
 **** Section Computed Variables  ******
 ***************************************/
//#region Computed
//#endregion

/***************************************
 **** Section Watchers *****************
 ***************************************/
//#region Watchers
//#endregion

/***************************************
 **** Section Lifecycle Hooks  *********
 ***************************************/
//#region Lifecycle Hooks
//#endregion

/***************************************
 **** Section Functions Declaration ****
 ***************************************/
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

function getInitialCalendarValue(val: string) {
  if (!val) return undefined;
  try {
    return parseDate(val);
  } catch {
    return undefined;
  }
}

function formatDateString(val: string) {
  const parsed = getInitialCalendarValue(val);
  return parsed ? df.format(parsed.toDate(getLocalTimeZone())) : "DD / MM / YYYY";
}

const onSubmit = form.handleSubmit(function (values) {
  emit("update-profile", values);
});
//#endregion
</script>

<template>
  <form @submit="onSubmit" class="space-y-6">
    <!-- Header Title & Subtitle -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900 tracking-tight">Profile</h1>
      <p class="text-xs text-gray-500 mt-1">
        Manage your saved addresses for fast and easy checkout across our marketplaces
      </p>
    </div>

    <!-- Contact Information Section -->
    <div class="bg-white p-7 rounded-3xl border border-gray-100 shadow-xs space-y-5">
      <h2 class="text-lg font-bold text-gray-900">Contact Information</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <!-- Email Field -->
        <FormField v-slot="{ componentField }" name="email">
          <FormItem class="space-y-1.5">
            <FormLabel class="text-xs font-semibold text-gray-700">Email</FormLabel>
            <FormControl>
              <div class="relative">
                <Input
                  v-bind="componentField"
                  :ref="(el) => setInputRef(el, 'email')"
                  type="email"
                  :disabled="disabledFields.email"
                  :class="[
                    'h-12 border-purple-200 text-purple-900 rounded-2xl px-4 text-sm font-medium pr-10 focus-visible:ring-purple-500/20',
                    disabledFields.email ? 'bg-purple-50/40 opacity-70 cursor-not-allowed' : 'bg-purple-50/80'
                  ]"
                />
                <button
                  type="button"
                  @click="toggleField('email')"
                  class="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-purple-700 transition-colors"
                >
                  <Pencil :size="18" />
                </button>
              </div>
            </FormControl>
            <FormMessage class="text-xs text-red-500" />
          </FormItem>
        </FormField>

        <!-- Phone Number Field -->
        <FormField v-slot="{ componentField }" name="phoneNumber">
          <FormItem class="space-y-1.5">
            <FormLabel class="text-xs font-semibold text-gray-700">Phone number</FormLabel>
            <FormControl>
              <div class="relative">
                <Input
                  v-bind="componentField"
                  :ref="(el) => setInputRef(el, 'phoneNumber')"
                  type="text"
                  :disabled="disabledFields.phoneNumber"
                  :class="[
                    'h-12 border-gray-200 text-gray-800 rounded-2xl px-4 text-sm font-medium pr-10 focus-visible:ring-purple-500/20',
                    disabledFields.phoneNumber ? 'bg-gray-50 opacity-70 cursor-not-allowed' : 'bg-white'
                  ]"
                />
                <button
                  type="button"
                  @click="toggleField('phoneNumber')"
                  class="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-purple-700 transition-colors"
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

    <!-- Personal Information Section -->
    <div class="bg-white p-7 rounded-3xl border border-gray-100 shadow-xs space-y-5">
      <h2 class="text-lg font-bold text-gray-900">Personal Information</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <!-- First Name -->
        <FormField v-slot="{ componentField }" name="firstName">
          <FormItem class="space-y-1.5">
            <FormLabel class="text-xs font-semibold text-gray-700">First Name</FormLabel>
            <FormControl>
              <div class="relative">
                <Input
                  v-bind="componentField"
                  :ref="(el) => setInputRef(el, 'firstName')"
                  type="text"
                  :disabled="disabledFields.firstName"
                  :class="[
                    'h-12 border-gray-200 text-gray-800 rounded-2xl px-4 text-sm font-medium pr-10 focus-visible:ring-purple-500/20',
                    disabledFields.firstName ? 'bg-gray-50 opacity-70 cursor-not-allowed' : 'bg-white'
                  ]"
                />
                <button
                  type="button"
                  @click="toggleField('firstName')"
                  class="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-purple-700 transition-colors"
                >
                  <Pencil :size="18" />
                </button>
              </div>
            </FormControl>
            <FormMessage class="text-xs text-red-500" />
          </FormItem>
        </FormField>

        <!-- Last Name -->
        <FormField v-slot="{ componentField }" name="lastName">
          <FormItem class="space-y-1.5">
            <FormLabel class="text-xs font-semibold text-gray-700">Last Name</FormLabel>
            <FormControl>
              <div class="relative">
                <Input
                  v-bind="componentField"
                  :ref="(el) => setInputRef(el, 'lastName')"
                  type="text"
                  :disabled="disabledFields.lastName"
                  :class="[
                    'h-12 border-gray-200 text-gray-800 rounded-2xl px-4 text-sm font-medium pr-10 focus-visible:ring-purple-500/20',
                    disabledFields.lastName ? 'bg-gray-50 opacity-70 cursor-not-allowed' : 'bg-white'
                  ]"
                />
                <button
                  type="button"
                  @click="toggleField('lastName')"
                  class="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700 hover:text-purple-700 transition-colors"
                >
                  <Pencil :size="18" />
                </button>
              </div>
            </FormControl>
            <FormMessage class="text-xs text-red-500" />
          </FormItem>
        </FormField>

        <!-- Nationality Select Field -->
        <FormField v-slot="{ field }" name="nationality">
          <FormItem class="space-y-1.5">
            <FormLabel class="text-xs font-semibold text-gray-700">Nationality</FormLabel>
            <Select v-bind="field">
              <FormControl>
                <SelectTrigger class="h-12 bg-white border-gray-200 text-purple-700 rounded-2xl px-4 text-sm font-medium">
                  <SelectValue placeholder="Select Nationality" />
                </SelectTrigger>
              </FormControl>
              <SelectContent class="bg-white">
                <SelectItem value="Saudi">Saudi Arabia</SelectItem>
                <SelectItem value="Emirati">United Arab Emirates</SelectItem>
                <SelectItem value="Egyptian">Egyptian</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage class="text-xs text-red-500" />
          </FormItem>
        </FormField>

        <!-- Birthday Date Picker -->
        <FormField v-slot="{ value, handleChange }" name="birthday">
          <FormItem class="space-y-1.5 flex flex-col">
            <FormLabel class="text-xs font-semibold text-gray-700">Birthday</FormLabel>
            <Popover>
              <PopoverTrigger as-child>
                <FormControl>
                  <Button
                    variant="outline"
                    :class="
                      cn(
                        'h-12 w-full justify-between bg-white border-gray-200 rounded-2xl px-4 text-sm font-medium text-left focus-visible:ring-purple-500/20',
                        !value && 'text-gray-400'
                      )
                    "
                  >
                    <span>
                      {{ formatDateString(value) }}
                    </span>
                    <CalendarIcon :size="18" class="text-gray-700 opacity-80" />
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent class="w-auto p-0 bg-white" align="start">
                <Calendar
                  :model-value="getInitialCalendarValue(value)"
                  initial-focus
                  @update:model-value="(v) => handleChange(v ? v.toString() : '')"
                />
              </PopoverContent>
            </Popover>
            <FormMessage class="text-xs text-red-500" />
          </FormItem>
        </FormField>

        <!-- National ID (Read Only) -->
        <FormField v-slot="{ componentField }" name="nationalId">
          <FormItem class="space-y-1.5 md:col-span-2">
            <FormLabel class="text-xs font-semibold text-gray-700">National ID</FormLabel>
            <FormControl>
              <Input
                v-bind="componentField"
                readonly
                type="text"
                class="h-12 bg-gray-50/80 border-gray-200 text-purple-600 rounded-2xl px-4 text-sm font-bold tracking-widest cursor-not-allowed"
              />
            </FormControl>
          </FormItem>
        </FormField>
      </div>
    </div>

    <!-- Submit Button -->
    <div>
      <Button
        type="submit"
        class="bg-[#5E24A5] hover:bg-[#5E24A5]/90 text-white font-bold h-12 px-10 rounded-2xl shadow-md transition-all text-sm"
      >
        Update Profile
      </Button>
    </div>
  </form>
</template>

<style scoped></style>
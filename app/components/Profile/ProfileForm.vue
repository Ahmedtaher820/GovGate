<!-- ProfilePage.vue -->
<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
//#region Imports Icons
import { Pencil, Calendar } from "lucide-vue-next";
//#endregion

/***************************************
 **** Section Imports Components *******
 ***************************************/
//#region Imports Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
//#endregion

/***************************************
 **** Section General Imports  *********
 ***************************************/
//#region General Imports
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import * as z from "zod";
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
                  type="email"
                  class="h-12 bg-purple-50/60 border-purple-200 text-purple-900 rounded-2xl px-4 text-sm font-medium pr-10 focus-visible:ring-purple-500/20"
                />
                <Pencil :size="18" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none" />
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
                  type="text"
                  class="h-12 bg-white border-gray-200 text-gray-800 rounded-2xl px-4 text-sm font-medium pr-10 focus-visible:ring-purple-500/20"
                />
                <Pencil :size="18" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none" />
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
                  type="text"
                  class="h-12 bg-white border-gray-200 text-gray-800 rounded-2xl px-4 text-sm font-medium pr-10 focus-visible:ring-purple-500/20"
                />
                <Pencil :size="18" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none" />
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
                  type="text"
                  class="h-12 bg-white border-gray-200 text-gray-800 rounded-2xl px-4 text-sm font-medium pr-10 focus-visible:ring-purple-500/20"
                />
                <Pencil :size="18" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none" />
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
              <SelectContent>
                <SelectItem value="Saudi">Saudi Arabia</SelectItem>
                <SelectItem value="Emirati">United Arab Emirates</SelectItem>
                <SelectItem value="Egyptian">Egyptian</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage class="text-xs text-red-500" />
          </FormItem>
        </FormField>

        <!-- Birthday -->
        <FormField v-slot="{ componentField }" name="birthday">
          <FormItem class="space-y-1.5">
            <FormLabel class="text-xs font-semibold text-gray-700">Birthday</FormLabel>
            <FormControl>
              <div class="relative">
                <Input
                  v-bind="componentField"
                  type="text"
                  placeholder="DD / MM / YYYY"
                  class="h-12 bg-white border-gray-200 text-gray-800 placeholder-gray-400 rounded-2xl px-4 text-sm font-medium pr-10 focus-visible:ring-purple-500/20"
                />
                <Calendar :size="18" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-700 pointer-events-none" />
              </div>
            </FormControl>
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
        Upadate Profile
      </Button>
    </div>
  </form>
</template>

<style scoped></style>
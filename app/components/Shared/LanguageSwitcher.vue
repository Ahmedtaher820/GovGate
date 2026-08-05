<!-- LanguageSwitcher.vue -->
<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { Globe, ChevronDown, Check } from "lucide-vue-next";

const { locale, setLocale } = useI18n();

const isOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);

const languages = [
  { label: "English", value: "en", dir: "ltr" },
  { label: "عربي", value: "ar", dir: "rtl" },
];

const currentLanguage = computed(() => {
  return languages.find((lang) => lang.value === locale.value) || languages[0];
});

async function selectLanguage(langValue: string) {
  if (langValue !== locale.value) {
    await setLocale(langValue);
  }
  isOpen.value = false;
}

function toggleDropdown() {
  isOpen.value = !isOpen.value;
}

function handleClickOutside(event: MouseEvent) {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<template>
  <div ref="dropdownRef" class="relative inline-block text-left select-none">
    <!-- Trigger Button -->
    <button
      type="button"
      @click="toggleDropdown"
      class="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-gray-200/80 bg-white/80 hover:bg-white text-gray-700 hover:text-gray-900 shadow-2xs hover:shadow-xs transition-all duration-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500/20 active:scale-95"
      :aria-expanded="isOpen"
    >
      <Globe class="w-4 h-4 text-purple-600 transition-transform duration-300 group-hover:rotate-12" />
      <span class="leading-none">{{ currentLanguage.label }}</span>
      <ChevronDown
        class="w-3.5 h-3.5 text-gray-400 transition-transform duration-200"
        :class="{ 'rotate-180': isOpen }"
      />
    </button>

    <!-- Animated Dropdown Menu -->
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="transform scale-95 opacity-0 -translate-y-1"
      enter-to-class="transform scale-100 opacity-100 translate-y-0"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="transform scale-100 opacity-100 translate-y-0"
      leave-to-class="transform scale-95 opacity-0 -translate-y-1"
    >
      <div
        v-if="isOpen"
        class="absolute right-0 ltr:right-0 rtl:left-0 rtl:right-auto mt-2 w-36 origin-top-right rounded-2xl bg-white p-1.5 shadow-xl border border-gray-100 z-50 focus:outline-none"
      >
        <div class="space-y-0.5">
          <button
            v-for="lang in languages"
            :key="lang.value"
            @click="selectLanguage(lang.value)"
            class="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-xl transition-colors duration-150"
            :class="[
              locale === lang.value
                ? 'bg-purple-50 text-[#5E24A5]'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
            ]"
          >
            <span>{{ lang.label }}</span>
            <Check
              v-if="locale === lang.value"
              class="w-3.5 h-3.5 text-[#5E24A5]"
            />
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped></style>
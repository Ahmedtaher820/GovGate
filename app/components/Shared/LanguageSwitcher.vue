<script setup lang="ts">
const { locale, setLocale } = useI18n()

const languages = [
  {
    label: 'English',
    value: 'en',
  },
  {
    label: 'عربي',
    value: 'ar',
  },
]

const currentLocale = computed({
  get: () => locale.value,
  set: async (value: string) => {
    if (value !== locale.value) {
      await setLocale(value)
    }
  },
})
</script>

<template>
  <div
    class="relative inline-flex items-center rounded-full  px-3 py-2 transition-all duration-200 "
  >
    <Icon
      name="lucide:globe"
      class="mr-2 h-4 w-4 text-gray-500"
    />

    <select
      v-model="currentLocale"
      class="cursor-pointer appearance-none bg-transparent pr-3 text-sm font-medium mb- text-gray-700 outline-none"
    >
      <option
        v-for="lang in languages"
        :key="lang.value"
        :value="lang.value"
      >
        {{ lang.label }}
      </option>
    </select>

    <Icon
      name="lucide:chevron-down"
      class="pointer-events-none absolute right-3 h-4 w-4 text-gray-400"
    />
  </div>
</template>
<script setup lang="ts">
const icons = [
  "lucide:message-circle",
  "lucide:bell",
  "lucide:shopping-basket",
];
</script>

<template>
  <header
    class="flex items-center justify-between rounded-2xl bg-white px-20 py-5 shadow-sm"
  >
    <div class="flex items-center gap-8 w-full">
      <img src="/logo.svg" class="h-10" />

      <div class="flex h-12 items-center rounded-full bg-gray-100 px-5 w-[75%]">
        <Icon name="lucide:search" class="mr-3 text-sky-500" />

        <input
          type="text"
          placeholder="Search"
          class="flex-1 bg-transparent outline-none"
        />
      </div>
    </div>

    <div class="flex items-center gap-5">
      <div
        class="flex items-center border p-2 gap-6  rounded-3xl bg-[#F5F5F5]"
      >
        <div class="rounded-2xl bg-white px-2 py-1 text-sm flex gap-1 font-semibold items-center">
          <Icon name="lucide:map-pin" class="cursor-pointer text-xl" />
          <span> Dubai </span>
        </div>

        <SharedLanguageSwitcher />
      </div>

      <Icon
        v-for="icon in icons"
        :key="icon"
        :name="icon"
        class="cursor-pointer text-3xl"
      />

      <div class="flex items-center gap-1">
        <img
          src="https://img.magnific.com/premium-vector/character-avatar-isolated_729149-194801.jpg?semt=ais_hybrid&w=740&q=80"
          class="h-10 w-10 rounded-full object-cover"
        />

        <span class="font-medium text-sm text-nowrap"> Hi, Mohammed </span>
      </div>
    </div>
  </header>
</template>

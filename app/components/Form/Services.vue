<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
//#region Imports Icons
//#endregion

/***************************************
 **** Section Imports Components *******
 ***************************************/
//#region Imports Components
import { Checkbox } from "@/components/ui/checkbox";
//#endregion

/***************************************
 **** Section General Imports  *********
 ***************************************/
//#region General Imports
import { ref, computed } from "vue";
//#endregion

/***************************************
 **** Section Props Declaration ******
 ***************************************/
//#region Props
interface ServiceItem {
  id: string;
  name: string;
  logo: string;
}

interface Props {
  title?: string;
  items?: ServiceItem[];
  initialLimit?: number;
}

const props = withDefaults(defineProps<Props>(), {
  title: "Service",
  initialLimit: 7,
  items: () => [
    {
      id: "1",
      name: "Bldeyet dubai",
      logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "2",
      name: "Amer",
      logo: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "3",
      name: "Dubai",
      logo: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "4",
      name: "Health",
      logo: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "5",
      name: "Eqtsadya",
      logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "6",
      name: "Gov",
      logo: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "7",
      name: "Bldeyet dubai",
      logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "8",
      name: "Extra Service 1",
      logo: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "9",
      name: "Extra Service 2",
      logo: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "10",
      name: "Extra Service 3",
      logo: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "11",
      name: "Extra Service 4",
      logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "12",
      name: "Extra Service 5",
      logo: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "13",
      name: "Extra Service 6",
      logo: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "14",
      name: "Extra Service 7",
      logo: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=100&q=80",
    },
    {
      id: "15",
      name: "Extra Service 8",
      logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80",
    },
  ],
});
//#endregion

/***************************************
 **** Section Emits Declaration ********
 ***************************************/
//#region Emits
const emit = defineEmits<{
  (e: "more-brand-click"): void;
}>();
//#endregion

/***************************************
 **** Section Variables Declaration ****
 ***************************************/
//#region Variables
const selectedServices = defineModel<string[]>("services", {
  default: () => [],
});

const showAll = ref(false);
//#endregion

/***************************************
 **** Section Meta Declaration ******
 ***************************************/
//#region Meta
//#endregion

/***************************************
 **** Section Computed Variables ******
 ***************************************/
//#region Computed
const displayedItems = computed(() => {
  return showAll.value ? props.items : props.items.slice(0, props.initialLimit);
});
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
const toggleService = (id: string) => {
  const index = selectedServices.value.indexOf(id);
  if (index > -1) {
    selectedServices.value = selectedServices.value.filter(
      (item) => item !== id,
    );
  } else {
    selectedServices.value = [...selectedServices.value, id];
  }
};

function resetSelection() {
  selectedServices.value = [];
}

function toggleShowMore () {
  showAll.value = !showAll.value;
  emit("more-brand-click");
};
//#endregion
</script>

<template>
  <div
    class="w-full max-w-sm p-6 bg-white rounded-3xl border border-gray-100 shadow-sm space-y-5"
  >
    <!-- Header Title & Reset -->
    <div class="flex items-center justify-between">
      <h2 class="text-[16px] font-bold text-gray-900">{{ title }}</h2>
      <button
        type="button"
        @click="resetSelection"
        class="text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors"
      >
        Reset
      </button>
    </div>

    <!-- Service List Items -->
    <div class="space-y-3">
      <div
        v-for="service in displayedItems"
        :key="service.id"
        @click="toggleService(service.id)"
        class="flex items-center justify-between cursor-pointer group select-none"
      >
        <!-- Logo and Name -->
        <div class="flex items-center gap-3.5">
          <div
            class="w-10 h-10 rounded-full border border-gray-100 bg-gray-50 flex items-center justify-center overflow-hidden shrink-0"
          >
            <img
              :src="service.logo"
              :alt="service.name"
              class="w-full h-full object-cover"
            />
          </div>
          <span
            class="text-base font-medium text-gray-600 group-hover:text-gray-900 transition-colors"
          >
            {{ service.name }}
          </span>
        </div>

        <!-- Shadcn Checkbox Component with explicit size and color classes -->
        <div @click.stop>
          <Checkbox
            :id="`service-${service.id}`"
            class="h-5 w-5 rounded-md border-gray-300 data-[state=checked]:bg-[#5E24A5] data-[state=checked]:text-white dark:data-[state=checked]:border-[#5E24A5] dark:data-[state=checked]:bg-[#5E24A5]"
            :checked="selectedServices.includes(service.id)"
            @update:checked="toggleService(service.id)"
          />
        </div>
      </div>
    </div>

    <!-- More Brand / Show Less Footer Action -->
    <div class="pt-2">
      <button
        type="button"
        @click="toggleShowMore"
        class="flex items-center gap-1 text-purple-600 font-semibold text-base hover:text-purple-700 transition-colors"
      >
        <span>{{ showAll ? "Show Less" : "More Brand" }}</span>
        <Icon
          name="lucide:chevron-right"
          class="w-5 h-5 transition-transform duration-200"
          :class="{ 'rotate-90': showAll }"
        />
      </button>
    </div>
  </div>
</template>

<style scoped></style>

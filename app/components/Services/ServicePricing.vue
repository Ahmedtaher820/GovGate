<script setup lang="ts">
import { computed } from "vue";
import { Building2, CreditCard } from "lucide-vue-next";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

export interface AddOnItem {
  id: string;
  title: string;
  description: string;
  price: number;
}

interface Props {
  governmentFee: number;
  serviceFee: number;
  addons: AddOnItem[];
  selectedAddons: string[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: "update:selectedAddons", value: string[]): void;
  (e: "apply-pay"): void;
}>();

// Computed property that re-evaluates automatically whenever props.selectedAddons changes
const totalEstimate = computed(() => {
  const addonsTotal = props.addons
    .filter(
      (addon) =>
        props.selectedAddons && props.selectedAddons.includes(addon.id),
    )
    .reduce((sum, item) => sum + item.price, 0);

  return (
    Number(props.governmentFee || 0) +
    Number(props.serviceFee || 0) +
    addonsTotal
  );
});

function toggleAddon(id: string) {
  const exists = props.selectedAddons.includes(id);
  const updated = exists
    ? props.selectedAddons.filter((item) => item !== id)
    : [...props.selectedAddons, id];

  // Emit the updated array back up to the parent component via v-model
  emit("update:selectedAddons", updated);
}
</script>

<template>
  <div class="space-y-4">
    <!-- Section Title -->
    <div>
      <span class="text-xs font-bold tracking-wider text-purple-600 uppercase"
        >Transparent Pricing</span
      >
      <h2 class="text-2xl font-bold text-gray-900 tracking-tight">
        Service Fees
      </h2>
    </div>

    <!-- Fees Summary Cards Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <!-- Government Fees Card -->
      <div
        class="bg-purple-50/60 p-6 rounded-3xl border border-purple-100/60 space-y-3"
      >
        <div class="flex items-center gap-2 text-purple-700">
          <Building2 :size="18" />
          <span class="text-xs font-bold uppercase tracking-wider"
            >Government Fees</span
          >
        </div>
        <div class="text-3xl font-extrabold text-gray-900">
          AED {{ props.governmentFee }}
        </div>
        <p class="text-xs text-gray-500 font-light">Paid directly to GDRFA</p>
      </div>

      <!-- Service Fees Card -->
      <div
        class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-3"
      >
        <div class="flex items-center gap-2 text-blue-600">
          <CreditCard :size="18" />
          <span class="text-xs font-bold uppercase tracking-wider"
            >Service Fees</span
          >
        </div>
        <div class="text-3xl font-extrabold text-gray-900">
          AED {{ props.serviceFee }}
        </div>
        <p class="text-xs text-gray-500 font-light">
          GovGate processing & support
        </p>
      </div>
    </div>

    <!-- Optional Add-ons Box -->
    <div
      class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4"
    >
      <h3 class="text-sm font-bold text-gray-900">Optional Add-ons</h3>

      <div class="space-y-3">
        <div
          v-for="addon in props.addons"
          :key="addon.id"
          @click="toggleAddon(addon.id)"
          class="flex items-center justify-between p-4 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-gray-50 cursor-pointer transition-colors"
        >
          <div class="flex items-center gap-3.5">
            <!-- Shadcn Checkbox -->
            <div @click.stop>
              <Checkbox
                :id="`addon-${addon.id}`"
                class="h-5 w-5 rounded-md border-gray-300 data-[state=checked]:bg-[#5E24A5] data-[state=checked]:text-white"
                :checked="
                  props.selectedAddons &&
                  props.selectedAddons.includes(addon.id)
                "
                @update:checked="toggleAddon(addon.id)"
              />
            </div>
            <div>
              <h4 class="text-sm font-bold text-gray-900">{{ addon.title }}</h4>
              <p class="text-xs text-gray-500 font-light">
                {{ addon.description }}
              </p>
            </div>
          </div>

          <div class="text-sm font-bold text-gray-900">
            AED {{ addon.price }}
          </div>
        </div>
      </div>
    </div>

    <!-- Total Estimate Checkout Bar -->
    <div
      class="bg-[#5E24A5] p-6 rounded-3xl text-white flex items-center justify-between shadow-md"
    >
      <div>
        <span
          class="text-xs text-purple-200 font-medium tracking-wide uppercase"
          >Total Estimate</span
        >
        <div class="text-3xl font-extrabold tracking-tight">
          AED {{ totalEstimate }}
        </div>
      </div>

      <Button
        @click="emit('apply-pay')"
        class="bg-white text-[#5E24A5] hover:bg-purple-50 font-bold px-6 py-3 rounded-xl shadow-sm transition-all"
      >
        Apply & Pay →
      </Button>
    </div>
  </div>
</template>

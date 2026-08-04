<!-- pages/profile/clients.vue -->
<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
//#region Imports Icons
import { User, Mail, Phone, ChevronRight } from "lucide-vue-next";
//#endregion

/***************************************
 **** Section General Imports  *********
 ***************************************/
//#region General Imports
import { ref } from "vue";
//#endregion

/***************************************
 **** Section Variables & Interfaces ***
 ***************************************/
//#region Variables
export type ClientStatus = "active" | "inactive";

interface ClientItem {
  id: string;
  code: string;
  name: string;
  status: ClientStatus;
  statusLabel: string;
  contactName: string;
  email: string;
  phone: string;
  ordersCount: number;
  totalAmount: string;
  sinceDate: string;
  avatarUrl: string;
}

const clientsList = ref<ClientItem[]>([
  {
    id: "1",
    code: "CL-001",
    name: "Al-Rashidi Holdings",
    status: "active",
    statusLabel: "Active",
    contactName: "Ahmed Al-Rashidi",
    email: "ahmed@alrashidi.ae",
    phone: "+971 50 234 5678",
    ordersCount: 6,
    totalAmount: "5,850",
    sinceDate: "Jan 2024",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: "2",
    code: "CL-002",
    name: "Layla Business Group",
    status: "active",
    statusLabel: "Active",
    contactName: "Layla Abdulaziz",
    email: "layla@lbg.ae",
    phone: "+971 55 987 6543",
    ordersCount: 3,
    totalAmount: "3,200",
    sinceDate: "Mar 2024",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: "3",
    code: "CL-003",
    name: "Hassan Family Office",
    status: "active",
    statusLabel: "Active",
    contactName: "Omar Hassan",
    email: "omar@hassan.ae",
    phone: "+971 52 111 2222",
    ordersCount: 8,
    totalAmount: "14,500",
    sinceDate: "Oct 2023",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: "4",
    code: "CL-004",
    name: "Nair Consulting",
    status: "active",
    statusLabel: "Active",
    contactName: "Priya Nair",
    email: "priya@nair.ae",
    phone: "+971 56 333 4444",
    ordersCount: 2,
    totalAmount: "700",
    sinceDate: "Jun 2024",
    avatarUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: "5",
    code: "CL-005",
    name: "Al-Mansoori Group",
    status: "inactive",
    statusLabel: "Inactive",
    contactName: "Khalid Al-Mansoori",
    email: "khalid@mansoori.ae",
    phone: "+971 50 777 8888",
    ordersCount: 4,
    totalAmount: "3,200",
    sinceDate: "Dec 2023",
    avatarUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
  },
]);
//#endregion

/***************************************
 **** Section Meta Declaration  ******
 ***************************************/
//#region Meta
definePageMeta({
  layout: "profile",
});
useHead({
  title: "My Clients",
});
//#endregion

/***************************************
 **** Section Functions Declaration ****
 ***************************************/
//#region Functions
function getStatusBadgeStyle(status: ClientStatus) {
  if (status === "active") {
    return {
      dot: "bg-emerald-500",
      badge: "bg-emerald-50 text-emerald-700 border-emerald-100",
    };
  }
  return {
    dot: "bg-gray-400",
    badge: "bg-gray-100 text-gray-500 border-gray-200",
  };
}
//#endregion
</script>

<template>
  <div class="bg-white p-6 rounded-3xl space-y-3">
    <div
      v-for="client in clientsList"
      :key="client.id"
      class="bg-white hover:border-purple-200 p-4 sm:p-5 rounded-3xl border border-gray-200/80 shadow-2xs transition-all duration-150 flex items-center justify-between gap-4 group cursor-pointer"
    >
      <!-- Left Content: Avatar & Info -->
      <div class="flex items-center gap-4 min-w-0">
        <!-- Client Avatar -->
        <div class="w-12 h-12 rounded-2xl overflow-hidden shrink-0 bg-gray-100 border border-gray-100">
          <img
            :src="client.avatarUrl"
            :alt="client.name"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- Meta Details -->
        <div class="space-y-1 min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="bg-purple-50 text-purple-700 font-semibold px-2 py-0.5 rounded text-[11px]">
              {{ client.code }}
            </span>
            <span
              class="px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1.5 border"
              :class="getStatusBadgeStyle(client.status).badge"
            >
              <span class="w-1.5 h-1.5 rounded-full" :class="getStatusBadgeStyle(client.status).dot"></span>
              {{ client.statusLabel }}
            </span>
          </div>

          <h3 class="text-sm font-bold text-gray-900 group-hover:text-[#5E24A5] transition-colors truncate">
            {{ client.name }}
          </h3>

          <div class="flex items-center gap-4 text-xs text-gray-400 flex-wrap">
            <span class="flex items-center gap-1 text-[11px]">
              <User :size="12" /> {{ client.contactName }}
            </span>
            <span class="flex items-center gap-1 text-[11px]">
              <Mail :size="12" /> {{ client.email }}
            </span>
            <span class="flex items-center gap-1 text-[11px]">
              <Phone :size="12" /> {{ client.phone }}
            </span>
          </div>
        </div>
      </div>

      <!-- Right Content: Stats & Arrow -->
      <div class="flex items-center gap-6 sm:gap-8 shrink-0">
        <!-- Orders Count -->
        <div class="text-center hidden sm:block">
          <p class="text-base font-bold text-gray-900 leading-tight">{{ client.ordersCount }}</p>
          <p class="text-[10px] text-gray-400">Orders</p>
        </div>

        <!-- Total Spending & Date -->
        <div class="text-right">
          <p class="text-base font-bold text-[#5E24A5] leading-tight">AED {{ client.totalAmount }}</p>
          <p class="text-[10px] text-gray-400">Since {{ client.sinceDate }}</p>
        </div>

        <!-- Navigation Arrow -->
        <ChevronRight
          :size="16"
          class="text-gray-300 group-hover:text-[#5E24A5] group-hover:translate-x-0.5 transition-all"
        />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
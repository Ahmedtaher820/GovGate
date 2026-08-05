<!-- ProfileSidebar.vue -->
<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
//#region Imports Icons
import {
  User,
  Wallet,
  Package,
  MapPin,
  Users,
  Heart,
  FileText,
  ShieldCheck,
  RotateCcw,
  LogOut,
} from "lucide-vue-next";
//#endregion

/***************************************
 **** Section Emits Declaration ********
 ***************************************/
//#region Emits
const emit = defineEmits<{
  (e: "select", name: string): void;
  (e: "logout"): void;
}>();
//#endregion

/***************************************
 **** Section Variables Declaration ****
 ***************************************/
//#region Variables
const route = useRoute();

interface NavItem {
  name: string;
  icon: any;
  path?: string;
  disabledPath?: boolean;
  isLegalHeader?: boolean;
  isLogout?: boolean;
}

const routeItems: NavItem[] = [
  { name: "Profile", icon: User, path: "/profile" },
  { name: "Wallet", icon: Wallet, disabledPath: true, path: "/profile/wallet" },
  { name: "Orders", icon: Package, path: "/profile/orders" },
  { name: "My Address", icon: MapPin, path: "/profile/address" },
  { name: "My Clients", icon: Users, path: "/profile/my-clients" },
  { name: "Favorites", icon: Heart, path: "/profile/favorites" },
  { name: "LEGAL", icon: null, isLegalHeader: true },
  { name: "Terms & Conditions", icon: FileText, path: "/profile/terms-and-condition" },
  { name: "Privacy Policy", icon: ShieldCheck, path: "/profile/privacy" },
  { name: "Refund Policy", icon: RotateCcw, path: "/profile/refund-policy" },
  { name: "Logout", icon: LogOut, isLogout: true },
];
//#endregion

/***************************************
 **** Section Functions Declaration ****
 ***************************************/
//#region Functions
function isItemActive(itemPath?: string) {
  if (!itemPath) return false;
  return route.path === itemPath;
}

async function handleItemClick(item: NavItem) {
  if (item.isLegalHeader) return;

  if (item.isLogout) {
    emit("logout");
    return;
  }

  emit("select", item.name);

  if (item.path) {
    await navigateTo(item.path);
  }
}
//#endregion
</script>

<template>
  <!-- Changed min-h-screen to h-full -->
  <div
    class="p-3 bg-white h-full rounded-3xl flex flex-col gap-1.5 shadow-sm border border-gray-100/80"
  >
    <template v-for="item in routeItems" :key="item.name">
      <!-- Section Header (LEGAL) -->
      <div
        v-if="item.isLegalHeader"
        class="px-4 pt-4 pb-1 text-[10px] font-bold tracking-wider text-gray-400 uppercase"
      >
        {{ item.name }}
      </div>

      <!-- Navigation Item -->
      <button
        v-else
        type="button"
        @click="handleItemClick(item)"
        class="w-full flex items-center disabled:cursor-no-drop gap-3.5 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 text-left"
        :class="[
          isItemActive(item.path)
            ? 'bg-purple-50 text-[#5E24A5] font-bold shadow-xs'
            : item.isLogout
              ? 'text-red-500 hover:bg-red-50'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
        ]"
        :disabled="item.disabledPath"
      >
        <component
          :is="item.icon"
          :size="18"
          :class="
            isItemActive(item.path)
              ? 'text-[#5E24A5]'
              : item.isLogout
                ? 'text-red-500'
                : 'text-gray-500'
          "
        />
        <span>{{ item.name }}</span>
      </button>
    </template>
  </div>
</template>

<style scoped></style>
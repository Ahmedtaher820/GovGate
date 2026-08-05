<!-- ProfileSidebar.vue -->
<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 **************************************/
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
 **************************************/
//#region Emits
const emit = defineEmits<{
  (e: "select", key: string): void;
  (e: "logout"): void;
}>();
//#endregion

/***************************************
 **** Section Variables Declaration ****
 **************************************/
//#region Variables
const route = useRoute();
const { t } = useI18n();

interface NavItem {
  key: string;
  icon: any;
  path?: string;
  disabledPath?: boolean;
  isLegalHeader?: boolean;
  isLogout?: boolean;
}

const routeItems = computed<NavItem[]>(() => [
  { key: "sidebar.profile", icon: User, path: "/profile" },
  { key: "sidebar.wallet", icon: Wallet, disabledPath: true, path: "/profile/wallet" },
  { key: "sidebar.orders", icon: Package, path: "/profile/orders" },
  { key: "sidebar.myAddress", icon: MapPin, path: "/profile/address" },
  { key: "sidebar.myClients", icon: Users, path: "/profile/my-clients" },
  { key: "sidebar.favorites", icon: Heart, path: "/profile/favorites" },
  { key: "sidebar.legal", icon: null, isLegalHeader: true },
  { key: "sidebar.termsAndCondition", icon: FileText, path: "/profile/terms-and-condition" },
  { key: "sidebar.privacyPolicy", icon: ShieldCheck, path: "/profile/privacy" },
  { key: "sidebar.refundPolicy", icon: RotateCcw, path: "/profile/refund-policy" },
  { key: "sidebar.logout", icon: LogOut, isLogout: true },
]);
//#endregion

/***************************************
 **** Section Functions Declaration ****
 **************************************/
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

  emit("select", t(item.key));

  if (item.path) {
    await navigateTo(item.path);
  }
}
//#endregion
</script>

<template>
  <div
    class="p-3 bg-white h-full rounded-3xl flex flex-col gap-1.5 shadow-sm border border-gray-100/80"
  >
    <template v-for="item in routeItems" :key="item.key">
      <!-- Section Header (LEGAL) -->
      <div
        v-if="item.isLegalHeader"
        class="px-4 pt-4 pb-1 text-[10px] font-bold tracking-wider text-gray-400 uppercase text-left rtl:text-right"
      >
        {{ $t('sidebar.profile') }}
      </div>

      <!-- Navigation Item -->
      <button
        v-else
        type="button"
        @click="handleItemClick(item)"
        class="w-full flex items-center disabled:cursor-no-drop gap-3.5 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 text-left rtl:text-right"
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
        <span>{{ $t(item.key) }}</span>
      </button>
    </template>
  </div>
</template>

<style scoped></style>
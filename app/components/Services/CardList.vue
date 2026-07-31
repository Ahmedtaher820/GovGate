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
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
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
export interface ServiceItem {
  id: string | number;
  title: string;
  description: string;
  image: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  isFavorite?: boolean;
}

interface Props {
  items?: ServiceItem[];
  itemsPerPage?: number;
}

const props = withDefaults(defineProps<Props>(), {
  itemsPerPage: 6,
  items: () => [
    {
      id: 1,
      title: "Visa Exit",
      description: "Enroll visa equal visit for tourist in dubai",
      image:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80",
      price: 454.0,
      badge: "Top Item",
      isFavorite: false,
    },
    {
      id: 2,
      title: "Income swrvice",
      description: "Enroll visa equal visit for tourist in dubai",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=400&q=80",
      price: 30.99,
      isFavorite: false,
    },
    {
      id: 3,
      title: "Tawgeeh Service",
      description: "Enroll visa equal visit for tourist in dubai",
      image:
        "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=400&q=80",
      price: 196.84,
      oldPrice: 275.57,
      isFavorite: true,
    },
    {
      id: 4,
      title: "Medical Fitness",
      description: "Mandatory medical checkup for residency visa processing",
      image:
        "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=400&q=80",
      price: 320.0,
      oldPrice: 380.0,
      badge: "Popular",
      isFavorite: false,
    },
    {
      id: 5,
      title: "Emirates ID Typing",
      description: "Fast track typing service for Emirates ID application",
      image:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80",
      price: 150.0,
      isFavorite: false,
    },
    {
      id: 6,
      title: "Business License",
      description: "Commercial license issuance and trade name registration",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=400&q=80",
      price: 1250.0,
      oldPrice: 1500.0,
      badge: "Essential",
      isFavorite: true,
    },
    {
      id: 7,
      title: "Ejari Registration",
      description: "Official tenancy contract registration service",
      image:
        "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=400&q=80",
      price: 220.0,
      isFavorite: false,
    },
  ],
});
//#endregion

/***************************************
 **** Section Emits Declaration ********
 ***************************************/
//#region Emits
const emit = defineEmits<{
  (e: "toggle-favorite", id: string | number): void;
  (e: "add-to-cart", id: string | number): void;
}>();
//#endregion

/***************************************
 **** Section Variables Declaration ****
 ***************************************/
//#region Variables
const currentPage = ref(1);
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
const totalPages = computed(() =>
  Math.ceil(props.items.length / props.itemsPerPage),
);

const paginatedItems = computed(() => {
  const start = (currentPage.value - 1) * props.itemsPerPage;
  const end = start + props.itemsPerPage;
  return props.items.slice(start, end);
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
const handleFavorite = (id: string | number) => {
  emit("toggle-favorite", id);
};

const handleAddToCart = (id: string | number) => {
  emit("add-to-cart", id);
};

//#endregion
</script>

<template>
  <div class="space-y-6 w-full">
    <!-- Grid of Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      <SharedMainCard
        v-for="item in paginatedItems"
        :key="item.id"
        :item="item"
        @navigate-to-details="navigateToDetails"
        @toggle-favorite="handleFavorite"
        @add-to-cart="handleAddToCart"
      />
    </div>

    <!-- Shadcn Pagination Component -->
    <Pagination
      v-if="totalPages > 1"
      v-slot="{ page }"
      :items-per-page="props.itemsPerPage"
      :total="props.items.length"
      :default-page="1"
      @update:page="currentPage = $event"
    >
      <PaginationContent>
        <PaginationPrevious />

        <PaginationItem
          v-for="item in totalPages"
          :key="item"
          :value="item"
          as-child
        >
          <Button
            :variant="page === item ? 'default' : 'outline'"
            class="w-10 h-10 rounded-full"
          >
            {{ item }}
          </Button>
        </PaginationItem>

        <PaginationNext />
      </PaginationContent>
    </Pagination>
  </div>
</template>

<style scoped lang="scss"></style>

<script setup lang="ts">
import { ref } from "vue";
import ProductCard, { type ProductInfo } from "./ProductCard.vue";
import OrderModal, { type DocumentItem } from "./OrderModal.vue";

const isModalOpen = ref(false);

const productData = ref<ProductInfo>({
  id: 1,
  title: "Residence Visa Renewal",
  storeName: "GovGate Official Services",
  description: "Small description about the product.",
  priceText: "AED 1,250",
  isFavorite: false
});

const documentsData = ref<DocumentItem[]>([
  { id: 1, title: "Valid Passport", subtitle: "PDF, JPG, PNG • 5 MB max", status: "uploaded", fileFormats: "PDF, JPG, PNG", maxSize: "5 MB max", fileName: "passport.pdf" },
  { id: 2, title: "Emirates ID Copy", subtitle: "PDF, JPG • 2 MB max", status: "uploaded", fileFormats: "PDF, JPG", maxSize: "2 MB max", fileName: "eid.pdf" },
  { id: 3, title: "Personal Photo", subtitle: "JPG, PNG • 1 MB max", status: "uploaded", fileFormats: "JPG, PNG", maxSize: "1 MB max", fileName: "photo.jpg" },
  { id: 4, title: "Medical Certificate", subtitle: "PDF only • 5 MB max", status: "pending", fileFormats: "PDF only", maxSize: "5 MB max" },
  { id: 5, title: "Sponsor Passport Copy", subtitle: "PDF, JPG • 5 MB max", status: "pending", fileFormats: "PDF, JPG", maxSize: "5 MB max" },
  { id: 6, title: "Labour Contract", subtitle: "PDF only • 10 MB max", status: "pending", fileFormats: "PDF only", maxSize: "10 MB max" }
]);

const handlePlaceOrder = () => {
  isModalOpen.value = true;
};

const handleToggleFavorite = () => {
  productData.value.isFavorite = !productData.value.isFavorite;
};
</script>

<template>
  <div class="mx-auto py-4">
    <ServicesProductCard 
      :product="productData"
      @place-order="handlePlaceOrder"
      @toggle-favorite="handleToggleFavorite"
    />

    <ServicesOrderModal 
      :is-open="isModalOpen"
      :product="productData"
      :documents="documentsData"
      @close="isModalOpen = false"
      @update:documents="(docs) => documentsData = docs"
      @submit-order="console.log('Order submitted successfully!')"
    />
  </div>
</template>
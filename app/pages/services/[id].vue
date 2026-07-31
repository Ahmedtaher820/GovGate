<script setup lang="ts">
import { ref, onMounted } from "vue";

/***************************************
 **** Section Meta Declaration ******
 ***************************************/
//#region Meta
definePageMeta({
  layout: "service",
});
useHead({
  title: 'Service Details',
})
//#endregion

/***************************************
 **** Section Variables & Dummy Data ***
 ***************************************/
//#region Variables
const filters = ref({
  category: "",
});

// Main Product Interface
interface ProductDetailsData {
  id: string | number;
  title: string;
  storeName: string;
  description: string;
  priceText: string;
  images: string[];
  fullDescription: string;
  isFavorite?: boolean;
}

// Dummy data to use right now for rendering
const product = ref<ProductDetailsData>({
  id: 1,
  title: "Product Name",
  storeName: "Maksafi Book Store",
  description: "Small description about the product",
  priceText: "AED 8,000",
  images: [
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
  ],
  fullDescription:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
  isFavorite: false,
});

// Required Documents Dummy Data
const documentsList = ref([
  {
    id: 1,
    title: "Valid Passport",
    subtitle: "Minimum 6 months validity remaining",
    status: "uploaded",
    fileFormats: "PDF, JPG, PNG",
    maxSize: "5 MB max",
  },
  {
    id: 2,
    title: "Emirates ID Copy",
    subtitle: "Original or clear scanned copy",
    status: "ready",
    fileFormats: "PDF, JPG",
    maxSize: "2 MB max",
  },
  {
    id: 3,
    title: "Personal Photo",
    subtitle: "White background, passport-sized, recent",
    status: "pending",
    fileFormats: "JPG, PNG",
    maxSize: "1 MB max",
  },
  {
    id: 4,
    title: "Medical Certificate",
    subtitle: "From DHA-approved medical center",
    status: "pending",
    fileFormats: "PDF only",
    maxSize: "5 MB max",
  },
  {
    id: 5,
    title: "Sponsor Passport Copy",
    subtitle: "Copy of employer or sponsor passport",
    status: "pending",
    fileFormats: "PDF, JPG",
    maxSize: "5 MB max",
  },
  {
    id: 6,
    title: "Labour Contract",
    subtitle: "Current employment or sponsorship document",
    status: "pending",
    fileFormats: "PDF only",
    maxSize: "10 MB max",
  },
]);

// Pricing & Addons Dummy Data
const pricingData = ref({
  governmentFee: 370,
  serviceFee: 130,
  addons: [
    {
      id: "priority",
      title: "Priority Processing",
      description: "Reduce processing time to 3–5 days",
      price: 150,
    },
    {
      id: "delivery",
      title: "Document Delivery",
      description: "Receive documents delivered to your door",
      price: 50,
    },
    {
      id: "translation",
      title: "Translation Services",
      description: "Certified Arabic–English translation",
      price: 80,
    },
  ],
});

// Selected optional add-ons state
const selectedAddons = ref<string[]>([]);
//#endregion

/***************************************
 **** Section API Integration (Commented)*
 ***************************************/
//#region API Calling (Ready for backend implementation)
const fetchProductDetails = async (id: string | number) => {
  try {
    // const response = await $fetch(`/api/services/${id}`);
    // product.value = response.data;
  } catch (error) {
    console.error("Failed to fetch product details", error);
  }
};

const fetchDocumentRequirements = async () => {
  try {
    // const res = await $fetch('/api/service-requirements');
    // documentsList.value = res.data;
  } catch (error) {
    console.error("Failed to fetch documents", error);
  }
};

onMounted(() => {
  // Uncomment lines once your API endpoints are ready:
  // fetchProductDetails(1);
  // fetchDocumentRequirements();
});
//#endregion

/***************************************
 **** Section Actions / Handlers *******
 ***************************************/
//#region Functions
const handlePlaceOrder = (id: string | number) => {
  console.log("Place order for product:", id);
};

const handleAddToCart = (id: string | number) => {
  console.log("Add to cart product:", id);
};

const handleToggleFavorite = (id: string | number) => {
  product.value.isFavorite = !product.value.isFavorite;
  console.log("Toggle favorite for product:", id);
};

const handleRequestSample = (id: string | number) => {
  console.log("Request sample for product:", id);
};

const handleUploadDocument = (id: string | number) => {
  console.log("Upload document requested for ID:", id);
};

const handleViewDocument = (id: string | number) => {
  console.log("View document requested for ID:", id);
};

const handleApplyAndPay = () => {
  console.log(
    "Proceeding to payment with selected addons:",
    selectedAddons.value,
  );
};
//#endregion
</script>

<template>
  <div class="details-page py-8 min-h-screen space-y-12">
    <!-- Category Filter Bar -->
    <ServicesCategories
      v-model:category="filters.category"
      class="border-b pb-5"
    />
    <div class="px-20">
      <!-- Main Content Section: Left Details & Right Slider Gallery -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <!-- Left Side: Product Details Component -->
        <div class="lg:col-span-5">
          <ServicesProductDetails
            :product="product"
            @place-order="handlePlaceOrder"
            @add-to-cart="handleAddToCart"
            @toggle-favorite="handleToggleFavorite"
            @request-sample="handleRequestSample"
          />
        </div>

        <!-- Right Side: Product Image Slider Component -->
        <div class="lg:col-span-7">
          <ServicesProductGallery
            :images="product.images"
            :title="product.title"
          />
        </div>
      </div>

      <!-- Bottom Section: Service Description Component -->
      <ServicesProductDescription :description="product.fullDescription" />

      <!-- Required Documents & Pricing Grid Section -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mt-12">
        <!-- Left Section: Required Documents Component -->
        <div class="lg:col-span-7">
          <ServicesRequiredDocuments
            :documents="documentsList"
            @upload="handleUploadDocument"
            @view="handleViewDocument"
          />
        </div>

        <!-- Right Section: Service Pricing & Add-ons Component -->
        <div class="lg:col-span-5">
          <ServicesServicePricing
            :government-fee="pricingData.governmentFee"
            :service-fee="pricingData.serviceFee"
            :addons="pricingData.addons"
            v-model:selected-addons="selectedAddons"
            @apply-pay="handleApplyAndPay"
          />
        </div>

        <ServicesRecommendation class="col-span-12 my-12" />
      </div>
    </div>
  </div>
</template>

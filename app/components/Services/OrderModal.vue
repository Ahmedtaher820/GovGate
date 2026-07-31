<script setup lang="ts">
import { ref, computed } from "vue";
import { X, Check, FileText, Upload, AlertTriangle, ArrowRight } from "lucide-vue-next";
import { Button } from "@/components/ui/button";
import type { ProductInfo } from "./ProductCard.vue";

export interface DocumentItem {
  id: string | number;
  title: string;
  subtitle: string;
  status: 'uploaded' | 'ready' | 'pending';
  fileFormats: string;
  maxSize: string;
  fileName?: string;
}

interface Props {
  isOpen: boolean;
  product: ProductInfo;
  documents: DocumentItem[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'update:documents', docs: DocumentItem[]): void;
  (e: 'submit-order'): void;
  (e: 'navigate-thanks'): void;
  (e: 'navigate-services'): void;
}>();

const currentStep = ref<'documents' | 'review' | 'done'>('documents');
const localDocs = ref<DocumentItem[]>([...props.documents]);

const activeDocId = ref<string | number | null>(null);
const fileInputRef = ref<HTMLInputElement | null>(null);

const triggerFileUpload = (id: string | number) => {
  activeDocId.value = id;
  if (fileInputRef.value) {
    fileInputRef.value.value = "";
    fileInputRef.value.click();
  }
};

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0 && activeDocId.value !== null) {
    const file = target.files[0];
    const doc = localDocs.value.find(d => d.id === activeDocId.value);
    if (doc) {
      doc.status = 'uploaded';
      doc.fileName = file.name;
      emit('update:documents', localDocs.value);
    }
    activeDocId.value = null;
  }
};

const uploadedCount = computed(() => localDocs.value.filter(d => d.status === 'uploaded').length);
const totalDocs = computed(() => localDocs.value.length);
const remainingCount = computed(() => totalDocs.value - uploadedCount.value);
const uploadProgressPercent = computed(() => (uploadedCount.value / totalDocs.value) * 100);

const handleContinueToReview = () => {
  if (remainingCount.value === 0) {
    currentStep.value = 'review';
  }
};

const handleConfirmOrder = () => {
  currentStep.value = 'done';
  emit('submit-order');
};

const handleCloseAction = () => {
  emit('close');
  emit('navigate-thanks');
};

const handleContinueReserveAction = () => {
  navigateTo('/services/thanks')
  
};
</script>

<template>
  <Teleport to="body">
    <div v-if="props.isOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 overflow-y-auto">
      <div class="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[90vh]">
        
        <!-- Hidden Native File Input -->
        <input 
          ref="fileInputRef" 
          type="file" 
          class="hidden" 
          @change="handleFileChange" 
        />

        <!-- Modal Header -->
        <div class="flex items-center justify-between px-8 py-6 border-b border-gray-100">
          <div>
            <span class="text-xs font-bold tracking-wider text-purple-600 uppercase">{{ props.product.title }}</span>
            <h2 class="text-2xl font-bold text-gray-900 tracking-tight mt-0.5">
              {{ currentStep === 'done' ? 'Thank you for your request!' : 'Upload Your Documents' }}
            </h2>
          </div>

          <div class="flex items-center gap-3">
            <!-- Step Pills -->
            <div v-if="currentStep !== 'done'" class="hidden sm:flex items-center bg-gray-100 p-1 rounded-full text-xs font-semibold">
              <span 
                class="px-3 py-1 rounded-full transition-all"
                :class="currentStep === 'documents' ? 'bg-purple-600 text-white shadow-xs' : 'text-gray-500'"
              >
                Documents
              </span>
              <span 
                class="px-3 py-1 rounded-full transition-all"
                :class="currentStep === 'review' ? 'bg-purple-600 text-white shadow-xs' : 'text-gray-500'"
              >
                Review
              </span>
            </div>

            <button 
              type="button"
              @click="handleCloseAction"
              class="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
            >
              <X :size="18" />
            </button>
          </div>
        </div>

        <!-- Modal Body Content -->
        <div class="p-8 overflow-y-auto space-y-6 flex-1">
          
          <!-- STEP 1: DOCUMENTS -->
          <div v-if="currentStep === 'documents'" class="space-y-6">
            <div class="space-y-2">
              <div class="flex justify-between text-sm">
                <span class="font-semibold text-gray-700">{{ uploadedCount }} of {{ totalDocs }} documents uploaded</span>
              </div>
              <div class="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div 
                  class="bg-purple-600 h-full transition-all duration-300" 
                  :style="{ width: `${uploadProgressPercent}%` }"
                ></div>
              </div>
            </div>

            <div class="space-y-3">
              <div 
                v-for="doc in localDocs" 
                :key="doc.id"
                class="flex items-center justify-between p-4 rounded-2xl border transition-all"
                :class="doc.status === 'uploaded' ? 'border-emerald-200 bg-emerald-50/30' : 'border-gray-100 bg-gray-50/50'"
              >
                <div class="flex items-center gap-3.5">
                  <div 
                    class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
                    :class="doc.status === 'uploaded' ? 'bg-emerald-100 border-emerald-300 text-emerald-700' : 'bg-white border-gray-200 text-gray-500'"
                  >
                    <Check v-if="doc.status === 'uploaded'" :size="18" :stroke-width="3" />
                    <FileText v-else :size="18" />
                  </div>

                  <div>
                    <h4 class="text-sm font-bold text-gray-900">{{ doc.title }}</h4>
                    <p class="text-xs font-light" :class="doc.status === 'uploaded' ? 'text-emerald-700 font-medium' : 'text-gray-500'">
                      {{ doc.status === 'uploaded' && doc.fileName ? doc.fileName : doc.subtitle }}
                    </p>
                  </div>
                </div>

                <div>
                  <button 
                    v-if="doc.status === 'uploaded'"
                    type="button"
                    class="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-700 text-xs font-semibold flex items-center gap-1 cursor-default"
                  >
                    <Check :size="14" />
                    Uploaded ✓
                  </button>
                  <button 
                    v-else
                    type="button"
                    @click="triggerFileUpload(doc.id)"
                    class="px-4 py-2 rounded-xl bg-purple-100 hover:bg-purple-200 text-[#5E24A5] text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <Upload :size="14" />
                    Upload
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- STEP 2: REVIEW -->
          <div v-else-if="currentStep === 'review'" class="space-y-6 text-center py-8">
            <h3 class="text-xl font-bold text-gray-900">Review Your Submission</h3>
            <p class="text-sm text-gray-500 max-w-md mx-auto">
              All {{ totalDocs }} documents have been successfully verified and uploaded. Ready to submit your order to {{ props.product.storeName }}?
            </p>
            <div class="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-left space-y-2 max-w-md mx-auto">
              <div class="flex justify-between text-sm">
                <span class="text-gray-500">Service:</span>
                <span class="font-bold text-gray-900">{{ props.product.title }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-500">Total Price:</span>
                <span class="font-bold text-gray-900">{{ props.product.priceText }}</span>
              </div>
            </div>
          </div>

          <!-- STEP 3: DONE MATCHING IMAGE UI -->
          <div v-else-if="currentStep === 'done'" class="space-y-6 text-center py-6">
            <div class="w-20 h-20 bg-[#5E24A5] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
              <Check :size="40" :stroke-width="3" />
            </div>
            <div class="space-y-2">
              <h3 class="text-2xl font-bold text-gray-900 tracking-tight">Thank you for your request!</h3>
              <p class="text-sm font-light text-gray-500">
                Supplier will contact you shortly
              </p>
            </div>
          </div>

        </div>

        <!-- Modal Footer / Warning Bar -->
        <div class="p-6 bg-gray-50 border-t border-gray-100 space-y-4">
          <div 
            v-if="currentStep === 'documents' && remainingCount > 0" 
            class="flex items-center gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium"
          >
            <AlertTriangle :size="18" class="text-amber-600 shrink-0" />
            <span>Upload all <strong class="font-bold text-amber-950">{{ remainingCount }} remaining</strong> documents before continuing.</span>
          </div>

          <div>
            <Button 
              v-if="currentStep === 'documents'"
              @click="handleContinueToReview"
              :disabled="remainingCount > 0"
              class="w-full py-3.5 rounded-2xl font-bold text-white shadow-md transition-all flex items-center justify-center gap-2"
              :class="remainingCount > 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-[#5E24A5] hover:bg-[#5E24A5]/90'"
            >
              <span>Continue to Review</span>
              <ArrowRight :size="16" />
            </Button>

            <Button 
              v-else-if="currentStep === 'review'"
              @click="handleConfirmOrder"
              class="w-full py-3.5 rounded-2xl font-bold bg-[#5E24A5] hover:bg-[#5E24A5]/90 text-white shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>Confirm & Submit Order</span>
              <ArrowRight :size="16" />
            </Button>

            <Button 
              v-else-if="currentStep === 'done'"
              @click="handleContinueReserveAction"
              class="w-full py-3.5 rounded-2xl font-bold bg-[#5E24A5] hover:bg-[#5E24A5]/90 text-white shadow-md transition-all"
            >
              Continue Reserve
            </Button>
          </div>
        </div>

      </div>
    </div>
  </Teleport>
</template>
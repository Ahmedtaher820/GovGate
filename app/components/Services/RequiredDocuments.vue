<script setup lang="ts">
import { ref } from "vue";
import { FileText, Check, Upload, Eye, CheckCircle2 } from "lucide-vue-next";

export interface DocumentItem {
  id: string | number;
  title: string;
  subtitle: string;
  status: "uploaded" | "ready" | "pending";
  fileFormats: string;
  maxSize: string;
  fileUrl?: string;
  fileName?: string; // Added to keep track of the selected file name
}

interface Props {
  documents: DocumentItem[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: "upload", payload: { id: string | number; file: File }): void;
  (e: "view", id: string | number): void;
}>();

// Reference to track which document row is currently targeted for file selection
const activeDocId = ref<string | number | null>(null);
const fileInputRef = ref<HTMLInputElement | null>(null);

// Trigger hidden file input click
function triggerFileUpload(id: string | number) {
  activeDocId.value = id;
  if (fileInputRef.value) {
    fileInputRef.value.value = ""; // Reset input value to allow re-uploading the same file if needed
    fileInputRef.value.click();
  }
}

// Handle file selection from user's machine
function handleFileChange(event: Event) {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0 && activeDocId.value !== null) {
    const file = target.files[0];

    // Automatically update the document item locally for immediate UI feedback
    const doc = props.documents.find((d) => d.id === activeDocId.value);
    if (doc) {
      doc.status = "uploaded";
      doc.fileName = file.name;
      doc.fileUrl = URL.createObjectURL(file);
    }

    emit("upload", { id: activeDocId.value, file });
    activeDocId.value = null;
  }
}
</script>

<template>
  <div>
    <!-- Hidden Native File Input -->
    <input
      ref="fileInputRef"
      type="file"
      class="hidden"
      @change="handleFileChange"
    />

    <!-- Section Title -->
    <div>
      <span class="text-xs font-bold tracking-wider text-purple-600 uppercase"
        >What You Need</span
      >
      <h2 class="text-2xl font-bold text-gray-900 tracking-tight">
        Required Documents
      </h2>
    </div>

    <!-- Documents List Container -->
    <div
      class="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4 mt-4"
    >
      <div
        v-for="doc in props.documents"
        :key="doc.id"
        class="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl border transition-all gap-4"
        :class="
          doc.status === 'uploaded'
            ? 'border-emerald-200 bg-emerald-50/30'
            : 'border-gray-100 bg-gray-50/50'
        "
      >
        <!-- Left: Icon & Info -->
        <div class="flex items-start gap-3.5">
          <div
            class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors"
            :class="
              doc.status === 'uploaded'
                ? 'bg-emerald-100 border-emerald-300 text-emerald-700'
                : 'bg-white border-gray-200 text-gray-500'
            "
          >
            <Check
              v-if="doc.status === 'uploaded'"
              :size="18"
              :stroke-width="3"
            />
            <FileText v-else :size="18" />
          </div>

          <div class="space-y-1">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-base font-bold text-gray-900">{{
                doc.title
              }}</span>

              <!-- Status Badges -->
              <span
                v-if="doc.status === 'uploaded'"
                class="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700"
              >
                <CheckCircle2 :size="12" />
                Uploaded Valid
              </span>
              <span
                v-else-if="doc.status === 'ready'"
                class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700"
              >
                Ready
              </span>
              <span
                v-else
                class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-gray-200 text-gray-600"
              >
                Pending
              </span>
            </div>

            <!-- Dynamic Subtitle / File Name Output -->
            <p
              class="text-xs font-light"
              :class="
                doc.status === 'uploaded'
                  ? 'text-emerald-700 font-medium'
                  : 'text-gray-500'
              "
            >
              {{
                doc.status === "uploaded" && doc.fileName
                  ? `File selected: ${doc.fileName}`
                  : doc.subtitle
              }}
            </p>
          </div>
        </div>

        <!-- Right: Meta Info & Action Button -->
        <div
          class="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-200"
        >
          <div class="text-right">
            <div class="text-xs font-medium text-gray-400">
              {{ doc.fileFormats }}
            </div>
            <div class="text-xs font-semibold text-gray-600">
              {{ doc.maxSize }}
            </div>
          </div>

          <!-- Action Buttons -->
          <button
            v-if="doc.status === 'uploaded'"
            type="button"
            @click="emit('view', doc.id)"
            class="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-100 text-emerald-700 hover:bg-emerald-200 text-xs font-semibold transition-colors"
          >
            <Eye :size="14" />
            <span>View</span>
          </button>

          <button
            v-else
            type="button"
            @click="triggerFileUpload(doc.id)"
            class="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-100 text-[#5E24A5] hover:bg-purple-200 text-xs font-semibold transition-colors"
          >
            <Upload :size="14" />
            <span>Upload</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

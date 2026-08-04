<!-- pages/profile/order.vue -->
<script setup lang="ts">
/***************************************
 **** Section Imports Icons ************
 ***************************************/
//#region Imports Icons
import {
  User,
  Calendar,
  FileText,
  ChevronRight,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Eye,
  MessageSquare,
  Download,
  HelpCircle,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Lock,
  RotateCcw,
} from "lucide-vue-next";
//#endregion

/***************************************
 **** Section Imports Components *******
 ***************************************/
//#region Imports Components
import { Button } from "~/components/ui/button";
//#endregion

/***************************************
 **** Section General Imports  *********
 ***************************************/
//#region General Imports
import { ref, computed } from "vue";
//#endregion

/***************************************
 **** Section Variables & Interfaces ***
 ***************************************/
//#region Variables
export type RequestStatus =
  | "all"
  | "pending"
  | "under_review"
  | "approved"
  | "completed"
  | "rejected";

interface StatusTab {
  label: string;
  value: RequestStatus;
}

interface RequestDocument {
  id: string;
  name: string;
  status: string;
}

interface TimelineItem {
  title: string;
  date: string;
  status: "completed" | "current" | "pending";
}

interface RequestItem {
  id: string;
  referenceNo: string;
  title: string;
  status: RequestStatus;
  statusLabel: string;
  customerName: string;
  submittedDate: string;
  updatedDate: string;
  docCount: number;
  amount: number;
  phone?: string;
  email?: string;
  address?: string;
  progress?: number;
  serviceFee?: number;
  govFee?: number;
  processingTime?: string;
  documents?: RequestDocument[];
  notes?: string;
  timeline?: TimelineItem[];
}

const statusTabs: StatusTab[] = [
  { label: "All Requests", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Under Review", value: "under_review" },
  { label: "Approved", value: "approved" },
  { label: "Completed", value: "completed" },
  { label: "Rejected", value: "rejected" },
];

const selectedStatus = ref<RequestStatus>("all");
const selectedRequest = ref<RequestItem | null>(null);

const allRequests = ref<RequestItem[]>([
  {
    id: "1",
    referenceNo: "TH-2024-001",
    title: "Residency Permit Renewal",
    status: "approved",
    statusLabel: "Approved",
    customerName: "Ahmed Al-Rashidi",
    submittedDate: "Jul 15, 2024",
    updatedDate: "Jul 18, 2024",
    docCount: 3,
    amount: 850,
    phone: "+971 50 234 5678",
    email: "ahmed.rashidi@email.com",
    address: "Villa 12 1, Dubai, UAE",
    progress: 80,
    serviceFee: 250,
    govFee: 600,
    processingTime: "5-7 business days",
    documents: [
      { id: "d1", name: "Emirates ID", status: "PDF · Verified" },
      { id: "d2", name: "Current Residency Permit", status: "PDF · Verified" },
      { id: "d3", name: "Passport Copy", status: "PDF · Verified" },
    ],
    notes: "Passport expiry is in 3 months — please process urgently.",
    timeline: [
      { title: "Request Submitted", date: "Jul 15, 2024", status: "completed" },
      { title: "Documents Received", date: "Jul 15, 2024", status: "completed" },
      { title: "Under Review", date: "Jul 18, 2024", status: "completed" },
      { title: "Decision Made", date: "Jul 18, 2024", status: "current" },
      { title: "Service Completed", date: "Pending", status: "pending" },
    ],
  },
  {
    id: "2",
    referenceNo: "TH-2024-002",
    title: "Trade License Renewal",
    status: "under_review",
    statusLabel: "Under Review",
    customerName: "Layla Abdulaziz",
    submittedDate: "Jul 20, 2024",
    updatedDate: "Jul 21, 2024",
    docCount: 3,
    amount: 1200,
  },
  {
    id: "3",
    referenceNo: "TH-2024-003",
    title: "Family Visa Application",
    status: "completed",
    statusLabel: "Completed",
    customerName: "Omar Hassan",
    submittedDate: "Jul 5, 2024",
    updatedDate: "Jul 12, 2024",
    docCount: 4,
    amount: 2350,
  },
  {
    id: "4",
    referenceNo: "TH-2024-004",
    title: "NOC Letter Request",
    status: "pending",
    statusLabel: "Pending",
    customerName: "Priya Nair",
    submittedDate: "Jul 22, 2024",
    updatedDate: "Jul 22, 2024",
    docCount: 2,
    amount: 350,
  },
  {
    id: "5",
    referenceNo: "TH-2024-005",
    title: "Vehicle Registration Transfer",
    status: "rejected",
    statusLabel: "Rejected",
    customerName: "Khalid Al-Mansoori",
    submittedDate: "Jul 8, 2024",
    updatedDate: "Jul 10, 2024",
    docCount: 2,
    amount: 500,
  },
]);
//#endregion

/***************************************
 **** Section Computed Variables  ******
 ***************************************/
//#region Computed
const filteredRequests = computed(() => {
  if (selectedStatus.value === "all") return allRequests.value;
  return allRequests.value.filter((req) => req.status === selectedStatus.value);
});
//#endregion

/***************************************
 **** Section Meta Declaration  ******
 ***************************************/
//#region Meta
definePageMeta({
  layout: "profile",
});
useHead({
  title: "profile",
});
//#endregion

/***************************************
 **** Section Functions Declaration ****
 ***************************************/
//#region Functions
function selectTab(status: RequestStatus) {
  selectedStatus.value = status;
}

function openDetails(item: RequestItem) {
  selectedRequest.value = item;
}

function closeDetails() {
  selectedRequest.value = null;
}

function getStatusBadgeStyle(status: RequestStatus) {
  switch (status) {
    case "approved":
      return { dot: "bg-emerald-500", badge: "bg-emerald-50 text-emerald-700" };
    case "under_review":
      return { dot: "bg-blue-500", badge: "bg-blue-50 text-blue-700" };
    case "completed":
      return { dot: "bg-purple-600", badge: "bg-purple-100 text-purple-700" };
    case "pending":
      return { dot: "bg-amber-500", badge: "bg-amber-50 text-amber-700" };
    case "rejected":
      return { dot: "bg-red-500", badge: "bg-red-50 text-red-700" };
    default:
      return { dot: "bg-gray-400", badge: "bg-gray-100 text-gray-700" };
  }
}
//#endregion
</script>

<template>
  <div class="space-y-6">
    <!-- DETAILS VIEW -->
    <template v-if="selectedRequest">
      <div class="grid grid-cols-12 gap-6 items-start">
        
        <!-- Left Main Area (7 Columns) -->
        <div class="col-span-9 space-y-6">
          <!-- Hero Banner -->
          <div class="bg-[#5E24A5] text-white rounded-3xl p-6 relative shadow-xs">
            <button
              @click="closeDetails"
              class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 hover:bg-white/30 text-xs font-semibold backdrop-blur-md transition-all text-white mb-6"
            >
              <ArrowLeft :size="14" />
              <span>My Requests</span>
            </button>

            <div class="flex items-start gap-4 mb-6">
              <div class="w-14 h-14 bg-white rounded-2xl flex items-center justify-center p-2 shrink-0">
                <span class="text-[#5E24A5] font-black text-xs leading-none text-center">آمر<br/>amer</span>
              </div>
              <div>
                <div class="flex items-center gap-2 mb-1">
                  <span class="bg-white/20 px-2 py-0.5 rounded text-[11px] font-medium">
                    {{ selectedRequest.referenceNo }}
                  </span>
                  <span class="bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 rounded-full text-[11px] font-semibold flex items-center gap-1">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    {{ selectedRequest.statusLabel }}
                  </span>
                </div>
                <h2 class="text-xl font-bold">{{ selectedRequest.title }}</h2>
                <p class="text-xs text-purple-200 mt-1">
                  Submitted {{ selectedRequest.submittedDate }} · Updated {{ selectedRequest.updatedDate }}
                </p>
              </div>
            </div>

            <div class="bg-white/10 rounded-2xl p-4 backdrop-blur-xs">
              <div class="flex justify-between items-center text-xs font-semibold mb-2">
                <span class="uppercase tracking-wider text-purple-200 text-[10px]">Processing Progress</span>
                <span>{{ selectedRequest.progress || 80 }}%</span>
              </div>
              <div class="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                <div
                  class="bg-white h-full rounded-full transition-all duration-500"
                  :style="{ width: `${selectedRequest.progress || 80}%` }"
                ></div>
              </div>
            </div>

            <div class="grid grid-cols-12 gap-4 mt-6 pt-5 border-t border-purple-400/30 text-xs">
              <div class="col-span-3">
                <span class="flex items-center gap-1 text-purple-200 text-[11px] mb-0.5"><Phone :size="12" /> Phone</span>
                <p class="font-bold text-[11px] truncate">{{ selectedRequest.phone || '+971 50 234 5678' }}</p>
              </div>
              <div class="col-span-3">
                <span class="flex items-center gap-1 text-purple-200 text-[11px] mb-0.5"><Mail :size="12" /> Email</span>
                <p class="font-bold text-[11px] truncate">{{ selectedRequest.email || 'ahmed.rashidi@email.com' }}</p>
              </div>
              <div class="col-span-3">
                <span class="flex items-center gap-1 text-purple-200 text-[11px] mb-0.5"><MapPin :size="12" /> Address</span>
                <p class="font-bold text-[11px] truncate">{{ selectedRequest.address || 'Villa 12 1, Dubai, UAE' }}</p>
              </div>
              <div class="col-span-3">
                <span class="flex items-center gap-1 text-purple-200 text-[11px] mb-0.5"><User :size="12" /> Customer</span>
                <p class="font-bold text-[11px] truncate">{{ selectedRequest.customerName }}</p>
              </div>
            </div>
          </div>

          <!-- Documents -->
          <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-4">
            <div class="flex justify-between items-center">
              <h3 class="text-sm font-bold text-gray-900">Uploaded Documents</h3>
              <span class="bg-purple-100 text-[#5E24A5] text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                {{ selectedRequest.documents?.length || 3 }} files
              </span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2  gap-3">
              <div
                v-for="doc in selectedRequest.documents"
                :key="doc.id"
                class="flex items-center justify-between bg-primary-200  p-3 rounded-2xl bg-purple-50/40 border border-purple-100/60"
              >
                <div class="flex items-center gap-3 ">
                  <div class="w-8 h-8 bg-purple-200 text-[#5E24A5] rounded-xl flex items-center justify-center shrink-0">
                    <FileText :size="16" />
                  </div>
                  <div class="min-w-0">
                    <p class="text-xs font-bold text-gray-900 truncate">{{ doc.name }}</p>
                    <p class="text-[10px] text-gray-400">{{ doc.status }}</p>
                  </div>
                </div>
                <button class="text-[#5E24A5] hover:text-purple-800 text-xs font-bold flex items-center gap-1 shrink-0 ml-2">
                  <Eye :size="13" /> View
                </button>
              </div>
            </div>
          </div>

          <!-- Notes -->
          <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-3">
            <h3 class="text-sm font-bold text-gray-900">Additional Notes</h3>
            <div class="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/60 flex items-start gap-3">
              <MessageSquare :size="16" class="text-amber-600 mt-0.5 shrink-0" />
              <p class="text-xs text-amber-900 font-medium">
                {{ selectedRequest.notes || 'No additional notes.' }}
              </p>
            </div>
          </div>
        </div>

        <!-- Right Sidebar Area (5 Columns) -->
        <div class="col-span-3 space-y-6">
          <!-- Price Card -->
          <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-4">
            <div class="text-center pb-4 border-b border-gray-100">
              <span class="text-2xl font-black text-[#5E24A5]">AED {{ selectedRequest.amount }}</span>
              <p class="text-xs text-gray-400 mt-0.5">Total amount paid</p>
            </div>

            <div class="space-y-2.5 text-xs">
              <div class="flex justify-between text-gray-500">
                <span>Service fee</span>
                <span class="font-bold text-gray-900">AED {{ selectedRequest.serviceFee || 250 }}</span>
              </div>
              <div class="flex justify-between text-gray-500">
                <span>Government fee</span>
                <span class="font-bold text-gray-900">AED {{ selectedRequest.govFee || 600 }}</span>
              </div>
              <div class="flex justify-between text-gray-500">
                <span>Processing</span>
                <span class="font-bold text-gray-900">{{ selectedRequest.processingTime || '5–7 business days' }}</span>
              </div>
            </div>

            <div class="pt-3 border-t border-gray-100">
              <span class="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Current Status</span>
              <div class="mt-2 p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200/60 flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span class="text-xs font-bold text-emerald-700">{{ selectedRequest.statusLabel }}</span>
              </div>
            </div>

            <div class="space-y-2 text-xs pt-1">
              <div class="flex justify-between text-gray-500">
                <span>Submitted</span>
                <span class="font-semibold text-gray-900">{{ selectedRequest.submittedDate }}</span>
              </div>
              <div class="flex justify-between text-gray-500">
                <span>Last updated</span>
                <span class="font-semibold text-gray-900">{{ selectedRequest.updatedDate }}</span>
              </div>
              <div class="flex justify-between text-gray-500">
                <span>Documents</span>
                <span class="font-semibold text-gray-900">{{ selectedRequest.documents?.length || 3 }} files</span>
              </div>
            </div>

            <div class="space-y-2 pt-2">
              <Button class="w-full h-10 bg-[#5E24A5] hover:bg-[#5E24A5]/90 text-white rounded-2xl text-xs font-bold gap-2">
                <Download :size="15" /> Download Receipt
              </Button>
              <Button variant="outline" class="w-full h-10 border-gray-200 text-gray-700 rounded-2xl text-xs font-bold gap-2">
                <HelpCircle :size="15" /> Contact Support
              </Button>
              <button
                @click="closeDetails"
                class="w-full text-center text-xs text-gray-400 hover:text-gray-900 pt-1 font-semibold"
              >
                &lt; Back to My Requests
              </button>
            </div>
          </div>

          <!-- Timeline -->
          <div class="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-4">
            <h4 class="text-xs font-bold text-gray-900 uppercase tracking-wider">Request Timeline</h4>
            <div class="relative pl-6 space-y-5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
              <div
                v-for="(t, idx) in selectedRequest.timeline"
                :key="idx"
                class="relative flex items-start gap-3"
              >
                <span
                  class="absolute -left-6 top-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[10px]"
                  :class="[
                    t.status === 'completed'
                      ? 'bg-emerald-600 text-white'
                      : t.status === 'current'
                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                        : 'bg-gray-100 text-gray-400'
                  ]"
                >
                  <CheckCircle2 v-if="t.status === 'completed' || t.status === 'current'" :size="10" />
                  <Clock v-else :size="10" />
                </span>
                <div>
                  <div class="flex items-center gap-2">
                    <p class="text-xs font-bold text-gray-900">{{ t.title }}</p>
                    <span
                      v-if="t.status === 'current'"
                      class="bg-purple-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full"
                    >
                      Current
                    </span>
                  </div>
                  <p class="text-[10px] text-gray-400 mt-0.5">{{ t.date }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Trust Badges -->
          <div class="bg-purple-50/50 border border-purple-100/80 p-4 rounded-3xl space-y-2 text-xs">
            <div class="flex items-center gap-2 text-[#5E24A5] font-semibold text-[11px]">
              <ShieldCheck :size="15" /> Government-certified provider
            </div>
            <div class="flex items-center gap-2 text-[#5E24A5] font-semibold text-[11px]">
              <Lock :size="15" /> Secure document handling
            </div>
            <div class="flex items-center gap-2 text-[#5E24A5] font-semibold text-[11px]">
              <RotateCcw :size="15" /> 100% refund if rejected
            </div>
          </div>
        </div>

      </div>
    </template>

    <!-- LIST VIEW -->
    <template v-else>
      <!-- Top Status Filter Tabs -->
      <div class="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          v-for="tab in statusTabs"
          :key="tab.value"
          @click="selectTab(tab.value)"
          class="px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-150"
          :class="[
            selectedStatus === tab.value
              ? 'bg-[#5E24A5] text-white shadow-xs'
              : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-50'
          ]"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- Requests Cards List -->
      <div class="space-y-3">
        <div
          v-if="filteredRequests.length === 0"
          class="bg-white p-12 rounded-3xl border border-gray-100 text-center text-gray-400 text-xs font-medium"
        >
          No requests found for this status.
        </div>

        <div
          v-else
          v-for="item in filteredRequests"
          :key="item.id"
          @click="openDetails(item)"
          class="bg-white hover:border-purple-200 p-4 sm:p-5 rounded-3xl border border-gray-200/80 shadow-2xs transition-all duration-150 cursor-pointer flex items-center justify-between gap-4 group"
        >
          <!-- Left Content -->
          <div class="flex items-center gap-4 min-w-0">
            <!-- Amer Logo -->
            <div class="w-12 h-12 bg-white rounded-2xl border border-gray-100 flex items-center justify-center p-1.5 shrink-0">
              <span class="text-[#5E24A5] font-black text-xs leading-none text-center">آمر<br/>amer</span>
            </div>

            <!-- Request Brief Meta -->
            <div class="space-y-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="bg-purple-50 text-purple-700 font-semibold px-2 py-0.5 rounded text-[11px]">
                  {{ item.referenceNo }}
                </span>
                <span
                  class="px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1.5"
                  :class="getStatusBadgeStyle(item.status).badge"
                >
                  <span class="w-1.5 h-1.5 rounded-full" :class="getStatusBadgeStyle(item.status).dot"></span>
                  {{ item.statusLabel }}
                </span>
              </div>

              <h3 class="text-sm font-bold text-gray-900 group-hover:text-[#5E24A5] transition-colors truncate">
                {{ item.title }}
              </h3>

              <div class="flex items-center gap-3 text-xs text-gray-400 flex-wrap">
                <span class="flex items-center gap-1 text-[11px]"><User :size="12" /> {{ item.customerName }}</span>
                <span class="flex items-center gap-1 text-[11px]"><Calendar :size="12" /> {{ item.submittedDate }}</span>
                <span class="flex items-center gap-1 text-[11px]"><FileText :size="12" /> {{ item.docCount }} docs</span>
              </div>
            </div>
          </div>

          <!-- Right Content (Price & Date Layout Fix) -->
          <div class="flex items-center gap-3 shrink-0">
            <div class="text-right">
              <p class="text-base font-bold text-[#5E24A5]">AED {{ item.amount }}</p>
              <p class="text-[10px] text-gray-400">Updated {{ item.updatedDate }}</p>
            </div>
            <ChevronRight :size="16" class="text-gray-300 group-hover:text-[#5E24A5] group-hover:translate-x-0.5 transition-all" />
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped></style>
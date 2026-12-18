<template>
  <div>
    <div class="min-h-screen text-tx-primary -mt-4">
      <div class="flex items-center gap-2 mb-3">
        <LazyVBackButton to="/dashboard/orders" label="Orders" />
      </div>

      <LazyVBreadcrumb
        class="mb-4"
        :overrides="{ [String($route.params.id)]: orderId }"
      />

      <!-- Top Breadcrumb & Actions -->
      <header
        class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6"
      >
        <div>
          <div class="flex items-center gap-4">
            <h1 class="text-3xl font-bold tracking-tight">{{ orderId }}</h1>
            <div class="flex gap-2">
              <span class="badge bg-status-yellow-dim text-status-yellow"
                >PROCESSING</span
              >
              <span class="badge bg-success-dim text-success">PAID</span>
            </div>
          </div>
          <p class="text-xs text-tx-secondary mt-2 font-medium">
            Created on {{ createdAt }}
          </p>
        </div>

        <div class="flex items-center gap-3">
          <LazyVButton
            variant="secondary"
            className="px-5 py-2.5 rounded-xl text-xs font-bold border-border-subtle bg-bg-elevated hover:bg-bg-elevated transition-all"
          >
            Confirm
          </LazyVButton>
          <LazyVButton
            className="px-5 py-2.5 bg-brand hover:bg-brand-hover text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-indigo-600/20"
          >
            Ship items
          </LazyVButton>
          <LazyVButton
            variant="none"
            className="p-2.5 bg-bg-elevated border border-border-subtle rounded-xl text-tx-secondary hover:text-tx-primary transition-colors"
          >
            <Icon name="ph:printer-bold" />
          </LazyVButton>
          <LazyVButton
            variant="secondary"
            icon="ph:receipt-x-bold"
            iconPosition="left"
            className="px-5 py-2.5 rounded-xl text-xs font-bold border-border-subtle bg-bg-elevated hover:bg-bg-elevated transition-all"
            :label="t('dashboard.ops.refundDialog.action')"
            @click="refundOpen = true"
          />
          <LazyVButton
            variant="none"
            className="px-5 py-2.5 text-red-500/70 hover:text-red-500 text-xs font-bold transition-colors"
          >
            Cancel
          </LazyVButton>
          <LazyVButton
            variant="none"
            className="p-2.5 bg-bg-elevated border border-border-subtle rounded-xl text-tx-secondary hover:text-tx-primary transition-colors"
          >
            <Icon name="ph:dots-three-bold" />
          </LazyVButton>
        </div>
      </header>

      <!-- Order Timeline / Stepper -->
      <section class="card px-4 py-3.5 mb-6 relative overflow-hidden">
        <div class="flex justify-between items-start relative z-10">
          <div
            v-for="(step, i) in timeline"
            :key="step.name"
            class="flex flex-col items-center flex-1 relative"
          >
            <!-- Connector Line -->
            <div
              v-if="i < timeline.length - 1"
              class="absolute top-5 start-[50%] w-full h-[2px] -z-10"
              :class="
                step.status === 'completed' ? 'bg-brand' : 'bg-bg-elevated'
              "
            ></div>

            <!-- Step Icon -->
            <div
              class="w-10 h-10 rounded-full flex items-center justify-center mb-4 transition-all"
              :class="[
                step.status === 'completed'
                  ? 'bg-brand text-white'
                  : step.status === 'active'
                    ? 'bg-brand-dim text-brand ring-2 ring-brand/30'
                    : 'bg-bg-elevated text-tx-muted',
              ]"
            >
              <Icon v-if="step.status === 'completed'" name="ph:check-bold" />
              <Icon
                v-else-if="step.status === 'active'"
                name="ph:circle-dashed-bold"
                class="animate-spin-slow"
              />
              <Icon v-else name="ph:circle-bold" />
            </div>

            <h4
              class="text-[10px] font-semibold tracking-[0.6px]"
              :class="
                step.status === 'upcoming' ? 'text-tx-muted' : 'text-tx-primary'
              "
            >
              {{ step.name }}
            </h4>
            <p
              class="text-[9px] font-bold mt-1"
              :class="step.status === 'active' ? 'text-brand' : 'text-tx-muted'"
            >
              {{ step.date }}
            </p>
          </div>
        </div>
      </section>

      <!-- Main Grid Content -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 items-stretch">
        <!-- Left Column: Items and Notes -->
        <div class="lg:col-span-2 h-full">
          <div class="h-full space-y-6 overflow-y-auto hide-scrollbar pb-10">
            <!-- Order Items Card -->
            <div class="card overflow-hidden">
              <div
                class="p-6 border-b border-border-subtle flex justify-between items-center"
              >
                <h3
                  class="text-xs font-black tracking-[0.15em] flex items-center gap-2"
                >
                  <Icon name="ph:package-bold" class="text-brand" />
                  Order Items
                </h3>
                <span class="text-eyebrow">1 Item</span>
              </div>

              <div class="px-4 py-3.5">
                <LazyVTable :headers="itemHeaders" :items="orderItems">
                  <template #cell(product)="{ item }">
                    <div class="py-2 flex items-center gap-4 text-start">
                      <img
                        :src="item.image"
                        class="w-14 h-14 rounded-xl object-cover grayscale opacity-70 border border-border-subtle"
                      />
                      <div>
                        <h5 class="text-sm font-bold">{{ item.name }}</h5>
                        <p class="text-[10px] text-tx-muted font-bold mt-1">
                          Size: {{ item.size }} | {{ item.color }}
                        </p>
                        <p class="text-[9px] text-tx-muted font-medium">
                          SKU: <span>{{ item.sku }}</span>
                        </p>
                      </div>
                    </div>
                  </template>
                  <template #cell(qty)="{ item }">
                    <span class="text-sm font-bold">{{ item.qty }}</span>
                  </template>
                  <template #cell(unitPrice)="{ item }">
                    <span class="text-sm font-bold text-tx-secondary"
                      >{{ formatMoney(item.unitPrice) }}</span
                    >
                  </template>
                  <template #cell(total)="{ item }">
                    <span class="text-sm font-bold"
                      >{{ formatMoney(item.qty * item.unitPrice) }}</span
                    >
                  </template>
                </LazyVTable>

                <!-- Summary -->
                <div
                  class="mt-6 pt-6 border-t border-border-subtle flex flex-col items-end space-y-4"
                >
                  <div class="w-full max-w-[240px] space-y-3">
                    <div
                      class="flex justify-between text-xs font-bold text-tx-muted"
                    >
                      <span>Subtotal</span>
                      <span class="font-mono">{{ formatMoney(189) }}</span>
                    </div>
                    <div
                      class="flex justify-between text-xs font-bold text-tx-muted"
                    >
                      <span>Shipping (Standard)</span>
                      <span class="font-mono">{{ formatMoney(10) }}</span>
                    </div>
                    <div
                      class="flex justify-between text-xs font-bold text-tx-muted"
                    >
                      <span>Tax</span>
                      <span class="font-mono">{{ formatMoney(0) }}</span>
                    </div>
                    <div
                      class="flex justify-between items-center pt-4 border-t border-border-subtle"
                    >
                      <span class="text-xs font-black tracking-widest"
                        >Total</span
                      >
                      <span class="text-xl font-bold text-brand font-mono">{{ formatMoney(199) }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Order Notes Card -->
            <div class="card px-4 py-3.5">
              <h3
                class="text-xs font-black tracking-[0.15em] flex items-center gap-2 mb-6"
              >
                <Icon name="ph:notebook-bold" class="text-brand" />
                {{ t('dashboard.ops.orderTimeline.notesTitle') }}
              </h3>
              <fulfil-order-notes :notes="orderNotes" @add="onAddNote" />
            </div>

            <!-- Order Activity Timeline Card -->
            <div class="card px-4 py-3.5">
              <h3
                class="text-xs font-black tracking-[0.15em] flex items-center gap-2 mb-6"
              >
                <Icon name="ph:clock-counter-clockwise-bold" class="text-brand" />
                {{ t('dashboard.ops.orderTimeline.title') }}
              </h3>
              <fulfil-order-timeline :events="orderEvents" />
            </div>
          </div>
        </div>

        <!-- Right Column: Sidebar Panels -->
        <aside class="space-y-6">
          <!-- Customer Panel -->
          <div class="card p-6">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-eyebrow">Customer</h3>
              <LazyVButton
                variant="none"
                className="text-[10px] font-bold text-brand hover:underline"
              >
                Profile
                <Icon
                  name="ph:arrow-square-out-bold"
                  class="inline ms-1 icon-nudge-diagonal"
                />
              </LazyVButton>
            </div>
            <div class="flex items-center gap-4 mb-6">
              <img
                src="/img/avatar-01.png"
                class="w-12 h-12 rounded-xl border border-border-default"
              />
              <div>
                <h4 class="font-bold">Ethan Laurent</h4>
                <p class="text-[10px] text-tx-secondary font-bold mt-1">
                  ethan.l@designstack.io
                </p>
                <p class="text-[10px] text-tx-muted mt-0.5">
                  +1 (555) 012-9842
                </p>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div
                class="bg-bg-elevated border border-border-subtle p-4 rounded-xl"
              >
                <p class="text-eyebrow mb-2">Orders</p>
                <p class="text-[22px] font-semibold">12</p>
              </div>
              <div
                class="bg-bg-elevated border border-border-subtle p-4 rounded-xl"
              >
                <p class="text-eyebrow mb-2">LTV</p>
                <p class="text-[22px] font-semibold font-mono">{{ formatMoney(4200, { maximumFractionDigits: 0 }) }}</p>
              </div>
            </div>
          </div>

          <!-- Shipping & Logistics Panel -->
          <div class="card p-6">
            <h3 class="text-eyebrow mb-6">Shipping & Logistics</h3>
            <div class="space-y-6">
              <div class="flex gap-4">
                <Icon name="ph:map-pin-bold" class="text-brand mt-1 shrink-0" />
                <div>
                  <h4
                    class="text-[10px] font-semibold text-tx-secondary tracking-[0.6px] mb-2"
                  >
                    Delivery Address
                  </h4>
                  <p
                    class="text-xs text-tx-secondary leading-relaxed font-medium"
                  >
                    88 Market St, Suite 200<br />
                    San Francisco, CA 94103<br />
                    United States
                  </p>
                </div>
              </div>
              <div class="flex gap-4">
                <Icon name="ph:truck-bold" class="text-brand mt-1 shrink-0" />
                <div>
                  <h4
                    class="text-[10px] font-semibold text-tx-secondary tracking-[0.6px] mb-2"
                  >
                    Carrier & Tracking
                  </h4>
                  <p class="text-xs text-tx-primary font-bold mb-3">
                    FedEx -
                    <span class="text-tx-secondary font-medium"
                      >Standard Worldwide</span
                    >
                  </p>
                  <div class="flex items-center gap-2">
                    <div
                      class="flex-1 bg-bg-primary border border-border-default rounded-lg px-3 py-2 text-[10px] font-bold text-tx-secondary"
                    >
                      FX-89323-2394
                    </div>
                    <LazyVButton
                      variant="none"
                      className="bg-bg-elevated p-2 rounded-lg text-tx-secondary hover:text-tx-primary transition-colors"
                    >
                      <Icon name="ph:copy-bold" />
                    </LazyVButton>
                  </div>
                  <LazyVButton
                    variant="none"
                    className="text-[10px] font-bold text-brand mt-4 hover:underline block text-start"
                  >
                    Track Package
                  </LazyVButton>
                </div>
              </div>
            </div>
          </div>

          <!-- Payment Method Panel -->
          <div class="card p-6">
            <h3 class="text-eyebrow mb-6">Payment Method</h3>
            <div
              class="bg-bg-elevated border border-border-subtle p-4 rounded-xl flex items-center justify-between"
            >
              <div class="flex items-center gap-3">
                <div
                  class="w-8 h-8 bg-brand-dim rounded-lg flex items-center justify-center"
                >
                  <Icon name="ph:stripe-logo-bold" class="text-brand text-lg" />
                </div>
                <div>
                  <h4 class="text-xs font-bold">Stripe Checkout</h4>
                  <p class="text-[9px] text-tx-muted font-bold mt-0.5">
                    ch_3Nle...8Zkz
                  </p>
                </div>
              </div>
              <span class="badge bg-success-dim text-success">PAID</span>
            </div>
          </div>
        </aside>
      </div>
    </div>

    <fulfil-refund-dialog
      v-model="refundOpen"
      :lines="refundLines"
      :shipping-paid="10"
      @confirm="onRefund"
    />
  </div>
</template>

<script lang="ts" setup>
const { formatMoney } = useCurrency();
import type { RefundPayload } from "@/types/fulfillment";

const route = useRoute();
const { t } = useI18n();
const orderId = computed(() => `ORD-${route.params.id}`);

const detailStore = useFulfilOrderDetailStore();
detailStore.ensure(orderId.value);
const orderEvents = computed(() => detailStore.events[orderId.value] ?? []);
const orderNotes = computed(() => detailStore.notes[orderId.value] ?? []);
const refundOpen = ref(false);

const onAddNote = (text: string) => {
  detailStore.addNote(orderId.value, text);
}

const onRefund = (payload: RefundPayload) => {
  detailStore.addRefund(orderId.value, payload);
}
const createdAt = "March 15, 2026, 10:45 AM";

const itemHeaders = [
  { label: "Product", key: "product", align: "start" },
  { label: "Qty", key: "qty", align: "center" },
  { label: "Unit Price", key: "unitPrice", align: "end" },
  { label: "Total", key: "total", align: "end" },
];

const orderItems = [
  {
    id: 1,
    name: "Velocity Elite Runner",
    size: "42",
    color: "Crimson",
    sku: "VER-42-CRIM",
    qty: 1,
    unitPrice: 189.0,
    image: "/img/product-01.png",
  },
];

const refundLines = orderItems.map((i) => ({
  sku: i.sku,
  name: i.name,
  qty: i.qty,
  unitPrice: i.unitPrice,
}));

// Timeline steps
const timeline = [
  { name: "New", date: "Oct 24, 10:45", status: "completed" },
  { name: "Confirmed", date: "Oct 24, 11:30", status: "completed" },
  { name: "Processing", date: "ACTIVE", status: "active" },
  { name: "Shipped", date: "pending", status: "upcoming" },
  { name: "Delivered", date: "pending", status: "upcoming" },
];

definePageMeta({
  layout: "dashboard",
});

useSeoPage({
  titleTemplate: () => "Order " + orderId.value,
});
</script>

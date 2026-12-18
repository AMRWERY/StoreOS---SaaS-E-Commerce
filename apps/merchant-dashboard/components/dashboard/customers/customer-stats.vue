<template>
  <div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <LazyVStatCard
        v-for="{ isMoney, ...stat } in stats"
        :key="stat.label"
        v-bind="stat"
        :value="isMoney ? formatMoney(Number(stat.value)) : stat.value"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
const { formatMoney } = useCurrency();
defineProps<{
  stats: any[];
}>();
</script>
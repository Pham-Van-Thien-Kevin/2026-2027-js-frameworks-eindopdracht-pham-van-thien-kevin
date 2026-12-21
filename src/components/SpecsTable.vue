<script setup lang="ts">
import { computed } from 'vue'
import { formatSpecLabel } from '@/utils/format'

const props = defineProps<{
  specifications: Record<string, string>
}>()

const rows = computed(() =>
  Object.entries(props.specifications).map(([key, value]) => ({
    key,
    label: formatSpecLabel(key),
    value,
  })),
)
</script>

<template>
  <table class="specs">
    <caption class="visually-hidden">
      Technical specifications
    </caption>
    <tbody>
      <tr v-for="row in rows" :key="row.key" class="specs__row">
        <th scope="row" class="specs__label">{{ row.label }}</th>
        <td class="specs__value">{{ row.value }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.specs {
  width: 100%;
  border-collapse: collapse;
}

.specs__row {
  border-bottom: var(--border);
}

.specs__label,
.specs__value {
  padding-block: var(--space-3);
  text-align: left;
  vertical-align: top;
}

.specs__label {
  width: 45%;
  padding-right: var(--space-4);
  font-weight: var(--weight-regular);
  color: var(--muted);
}
</style>

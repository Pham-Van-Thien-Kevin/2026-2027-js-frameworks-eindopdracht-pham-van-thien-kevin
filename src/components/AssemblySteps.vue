<script setup lang="ts">
import { computed } from 'vue'
import type { Assembly } from '@/types/chair'
import { pluralize } from '@/utils/format'

const props = defineProps<{
  assembly: Assembly
}>()

const facts = computed(() => [
  { label: 'Time', value: pluralize(props.assembly.minutes, 'minute', 'minutes') },
  { label: 'People', value: pluralize(props.assembly.people, 'person', 'people') },
  { label: 'Tools', value: props.assembly.toolsIncluded ? 'Included' : 'Not needed' },
])
</script>

<template>
  <div class="assembly">
    <dl class="assembly__facts">
      <div v-for="fact in facts" :key="fact.label" class="assembly__fact">
        <dt class="label">{{ fact.label }}</dt>
        <dd>{{ fact.value }}</dd>
      </div>
    </dl>
    <ol class="assembly__steps">
      <li v-for="step in assembly.steps" :key="step" class="assembly__step">{{ step }}</li>
    </ol>
  </div>
</template>

<style scoped>
.assembly {
  display: grid;
  gap: var(--space-5);
}

.assembly__facts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-3);
}

.assembly__fact {
  padding-top: var(--space-3);
  border-top: var(--border);
}

.assembly__fact dt {
  color: var(--muted);
}

.assembly__fact dd {
  margin: 0;
  font-size: var(--text-lg);
}

.assembly__steps {
  display: grid;
  gap: var(--space-3);
  padding: 0;
  list-style: none;
  counter-reset: step;
}

.assembly__step {
  display: grid;
  grid-template-columns: var(--space-6) 1fr;
  align-items: baseline;
  counter-increment: step;
}

.assembly__step::before {
  content: counter(step, decimal-leading-zero);
  font-size: var(--text-sm);
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}
</style>

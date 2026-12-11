<script setup lang="ts">
import type { KirbyLayout, KirbyLayoutColumnWidth } from 'kirby-types'

defineProps<{
  layouts: KirbyLayout[]
}>()

/** Returns the number of columns this column spans. */
function span(width: KirbyLayoutColumnWidth, columns = 12) {
  const [a = '1', b = '1'] = width.split('/')
  return columns * (Number.parseInt(a) / Number.parseInt(b))
}
</script>

<template>
  <div class="md:space-y-12">
    <section
      v-for="layout in layouts"
      :id="layout.id"
      :key="layout.id"
      class="gap-y-4 grid md:gap-16 md:grid-cols-12"
    >
      <div
        v-for="(column, index) in layout.columns"
        :key="index"
        :style="{
          gridColumn: `span ${span(column.width)}`,
        }"
      >
        <KirbyBlocks
          :blocks="column.blocks"
          class="prose text-secondary-900 font-serif md:text-xl md:font-350"
        />
      </div>
    </section>
  </div>
</template>

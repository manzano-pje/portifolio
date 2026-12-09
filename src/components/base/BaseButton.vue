<!--
==============================================================================
Nome: BaseButton.vue
Tipo: COMPONENT
Responsabilidade: Fornece um componente base reutilizável para ações de interface.
Padrão: BEM
==============================================================================
-->

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    href?: string
    target?: string
    rel?: string
  }>(),
  {
    variant: 'primary',
  }
)

const isExternal = computed(() => {
  if (!props.href) return false
  return props.href.startsWith('http://') || props.href.startsWith('https://')
})
</script>

<template>
  <a
    v-if="href"
    class="base-button"
    :class="`base-button--${variant}`"
    :href="href"
    :target="target ?? (isExternal ? '_blank' : undefined)"
    :rel="rel ?? (isExternal ? 'noopener noreferrer' : undefined)"
  >
    <slot />
  </a>

  <button v-else class="base-button" :class="`base-button--${variant}`">
    <slot />
  </button>
</template>

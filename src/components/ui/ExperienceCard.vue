<!--
==============================================================================
Nome: ExperienceCard.vue
Tipo: COMPONENT
Responsabilidade: Renderiza um item da linha do tempo de experiência profissional.
Dependências: BaseCard, Experience
Padrão: BEM
==============================================================================
-->

<script setup lang="ts">
import type { Experience } from '@/types'
import BaseCard from '@/components/base/BaseCard.vue'

defineProps<{
  experience: Experience
}>()
</script>

<template>
  <BaseCard class="experience-card">
    <div class="experience-card__header">
      <div>
        <h3 class="experience-card__role">{{ experience.role }}</h3>
        <span class="experience-card__company">{{ experience.company }}</span>
      </div>
      <span v-if="experience.period" class="experience-card__period">
        {{ experience.period }}
      </span>
    </div>

    <p class="experience-card__description">{{ experience.description }}</p>

    <div v-if="experience.activities?.length" class="experience-card__tags">
      <span
        v-for="activity in experience.activities"
        :key="activity"
        class="badge"
      >
        {{ activity }}
      </span>
    </div>
  </BaseCard>
</template>

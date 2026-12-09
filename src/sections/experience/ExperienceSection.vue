<!--
==============================================================================
Nome: ExperienceSection.vue
Tipo: COMPONENT
Responsabilidade: Renderiza a linha do tempo de experiências profissionais.
Dependências: ExperienceCard, experiences
Padrão: BEM
==============================================================================
-->

<script setup lang="ts">
import { experiences } from '@/content/experience'
import BaseTitle from '@/components/base/BaseTitle.vue'
import Container from '@/components/layout/Container.vue'
import Section from '@/components/layout/Section.vue'
import ExperienceCard from '@/components/ui/ExperienceCard.vue'
</script>

<template>
  <Section id="experiencia" class="experience-section">
    <Container class="experience-shell">
      <div class="experience-header">
        <span class="section-tag">Trajetória</span>
        <BaseTitle class="experience-title">Experiência Profissional</BaseTitle>
      </div>

      <div class="experience-timeline">
        <ExperienceCard
          v-for="item in experiences"
          :key="item.id"
          :experience="item"
        />
      </div>
    </Container>
  </Section>
</template>

<!--
==============================================================================
Nome: SkillsSection.vue
Tipo: COMPONENT
Responsabilidade: Renderiza o grid de stacks tecnológicas e práticas de engenharia.
Dependências: BaseTitle, Container, Section, SkillChip, skills
Padrão: BEM
==============================================================================
-->

<template>
  <Section id="skills" class="skills-section">
    <Container class="skills-shell">
      <div class="skills-header">
        <BaseTitle class="skills-title">Minha Stack</BaseTitle>
      </div>

      <div class="skills-grid">
        <SkillChip
          v-for="tech in techSkills"
          :key="tech.slug"
          :name="tech.name"
          :icon="`https://cdn.simpleicons.org/${tech.slug}/${tech.iconColor || '22d3ee'}`"
        />
      </div>

      <div class="skills-header-concepts">
        <BaseTitle class="skills-title">Práticas de Engenharia</BaseTitle>
      </div>

      <div class="skills-grid">
        <SkillChip
          v-for="concept in conceptSkills"
          :key="concept.item"
          :name="concept.item"
        />
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
import { conceptSkills, techSkills } from '@/content/skills'
import BaseTitle from '@/components/base/BaseTitle.vue'
import Container from '@/components/layout/Container.vue'
import Section from '@/components/layout/Section.vue'
import SkillChip from '@/components/ui/SkillChip.vue'
</script>
